// qa.mjs — headless QA for Palm Drift Grand Prix.
// Serves game/ locally, loads ?qa=1 in headless Chromium (the in-page suite
// drives the real controls), and also checks the page makes no external
// requests by inspecting the served HTML for remote references.
// Usage: node qa.mjs
import { createServer } from 'node:http';
import { readFileSync, existsSync } from 'node:fs';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
const execFileP = promisify(execFile); // async: the local server must stay responsive
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const html = readFileSync(join(here, 'game/index.html'), 'utf8');
const chrome = process.env.CHROME ||
  join(process.env.HOME, '.cache/ms-playwright/chromium-1255/chrome-linux64/chrome');

let pass = 0, fail = 0;
const check = (name, ok, detail = '') => {
  ok ? pass++ : fail++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ' — ' + detail : ''}`);
};

check('no external URLs in game file', !/https?:\/\//.test(html.replace(/make\.fun/g, '')) &&
  !/(src|href)\s*=\s*["']\/\//.test(html));
check('single self-contained file', !/<script[^>]+src=/.test(html) && !/<link/.test(html));

const server = createServer((req, res) => {
  res.writeHead(200, { 'content-type': 'text/html' });
  res.end(html);
});
await new Promise(r => server.listen(8937, r));
try {
  const { stdout: dom } = await execFileP(chrome, [
    '--headless=new', '--no-sandbox', '--disable-gpu', '--disable-component-update',
      '--no-first-run', '--disable-extensions', '--mute-audio',
      '--user-data-dir=/tmp/chrome-kart-qa', '--hide-scrollbars',
    '--window-size=1100,720', '--virtual-time-budget=8000',
    '--dump-dom', 'http://localhost:8937/index.html?qa=1',
  ], { encoding: 'utf8', timeout: 60000, maxBuffer: 1<<24 });
  const m = dom.match(/id="qa-results">([\s\S]*?)<\/div>/);
  if (!m) { check('in-page QA suite ran', false, 'no qa-results in DOM'); }
  else {
    for (const line of m[1].trim().split('\n')) {
      if (line.startsWith('QA:')) continue;
      const ok = line.startsWith('PASS');
      check('[page] ' + line.slice(5), ok);
    }
  }
  // each screenshot pose must render without a blank/crashed page
  for (const shot of ['menu', 'race', 'drift', 'finish']) {
    const { stdout: d } = await execFileP(chrome, [
      '--headless=new', '--no-sandbox', '--disable-gpu', '--disable-component-update',
      '--no-first-run', '--disable-extensions', '--mute-audio',
      '--user-data-dir=/tmp/chrome-kart-qa',
      '--window-size=1100,720', '--virtual-time-budget=3500',
      '--dump-dom', `http://localhost:8937/index.html?shot=${shot}`,
    ], { encoding: 'utf8', timeout: 60000, maxBuffer: 1<<24 });
    check(`pose ?shot=${shot} renders`, d.includes('PALM DRIFT') && d.includes('<canvas'));
  }
} finally { server.close(); }
console.log(`\nQA: ${pass}/${pass + fail} passed`);
process.exit(fail ? 1 : 0);

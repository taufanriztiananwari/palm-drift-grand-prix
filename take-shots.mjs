// take-shots.mjs — captures the four entry screenshots from the running
// game (real renders, unedited) with headless Chromium, then converts to
// JPEG (<=256 KiB, long side <=1280, short side >=480) via python3/PIL.
// Usage: node take-shots.mjs
import { createServer } from 'node:http';
import { readFileSync, mkdirSync } from 'node:fs';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
const execFileP = promisify(execFile); // async: the local server must stay responsive
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const html = readFileSync(join(here, 'game/index.html'), 'utf8');
const chrome = process.env.CHROME ||
  join(process.env.HOME, '.cache/ms-playwright/chromium-1255/chrome-linux64/chrome');
const SHOTS = [['1-menu.jpg', 'menu'], ['2-race.jpg', 'race'],
               ['3-drift.jpg', 'drift'], ['4-finish.jpg', 'finish']];
mkdirSync(join(here, 'screenshots'), { recursive: true });

const server = createServer((req, res) => {
  res.writeHead(200, { 'content-type': 'text/html' });
  res.end(html);
});
await new Promise(r => server.listen(8937, r));
try {
  for (const [name, shot] of SHOTS) {
    const png = join(here, 'screenshots', name.replace('.jpg', '.png'));
    await execFileP(chrome, [
      '--headless=new', '--no-sandbox', '--disable-gpu', '--disable-component-update',
      '--no-first-run', '--disable-extensions', '--mute-audio',
      '--user-data-dir=/tmp/chrome-kart-qa', '--hide-scrollbars',
      '--window-size=1100,720', '--virtual-time-budget=4500',
      `--screenshot=${png}`, `http://localhost:8937/index.html?shot=${shot}`,
    ], { timeout: 60000, stdio: 'pipe' });
    await execFileP('python3', ['-c', `
from PIL import Image
import sys
im = Image.open(sys.argv[1]).convert('RGB')
im.save(sys.argv[2], 'JPEG', quality=86)
print(sys.argv[2], im.size)
`, png, join(here, 'screenshots', name)], { stdio: 'inherit' });
    await execFileP('rm', [png]);
  }
} finally { server.close(); }
console.log('done');

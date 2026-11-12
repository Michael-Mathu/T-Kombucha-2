/**
 * Renders the brand templates to PNG using a locally installed Chromium browser
 * (Edge or Chrome). No extra dependencies.
 *
 *   node scripts/render-brand.mjs            render everything
 *   node scripts/render-brand.mjs mango      render one flavour
 *
 * Output:
 *   public/og/<flavor>.png            1200x630  (link previews)
 *   brand/export/<flavor>-feed.png    1080x1350 (Instagram 4:5)
 *   brand/export/<flavor>-story.png   1080x1920 (Stories and Reels covers)
 *
 * Needs an internet connection the first time, to load Fraunces and IBM Plex Mono.
 */
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const template = pathToFileURL(path.join(root, 'brand', 'template.html')).href;

const BROWSERS = [
  process.env.BROWSER_PATH,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);

const browser = BROWSERS.find((p) => existsSync(p));
if (!browser) {
  console.error('No Chrome or Edge found. Set BROWSER_PATH to its executable.');
  process.exit(1);
}

const FORMATS = {
  og: { w: 1200, h: 630, out: (f) => path.join(root, 'public', 'og', `${f}.png`) },
  feed: { w: 1080, h: 1350, out: (f) => path.join(root, 'brand', 'export', `${f}-feed.png`) },
  story: { w: 1080, h: 1920, out: (f) => path.join(root, 'brand', 'export', `${f}-story.png`) },
};
const ALL = ['home', 'hibiscus', 'mango', 'lemon'];
const only = process.argv[2];
const flavors = only ? [only] : ALL;

mkdirSync(path.join(root, 'public', 'og'), { recursive: true });
mkdirSync(path.join(root, 'brand', 'export'), { recursive: true });

for (const flavor of flavors) {
  for (const [format, spec] of Object.entries(FORMATS)) {
    // The home page only needs the link-preview image
    if (flavor === 'home' && format !== 'og') continue;
    const out = spec.out(flavor);
    const url = `${template}?flavor=${flavor}&format=${format}`;
    const res = spawnSync(
      browser,
      [
        '--headless=new',
        '--disable-gpu',
        '--hide-scrollbars',
        '--force-device-scale-factor=1',
        `--window-size=${spec.w},${spec.h}`,
        '--virtual-time-budget=10000',
        `--screenshot=${out}`,
        url,
      ],
      { stdio: 'ignore' }
    );
    console.log(res.status === 0 ? 'ok  ' : 'FAIL', path.relative(root, out));
  }
}

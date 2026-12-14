import { createReadStream, existsSync, statSync } from 'node:fs';
import { mkdir } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, resolve } from 'node:path';
import puppeteer from 'puppeteer-core';

const root = resolve('storybook-static');
const outDir = resolve('docs/images');

const shots = [
  { name: 'promo', story: 'components-promocard--readme' },
  { name: 'feedback', story: 'examples-feedback--readme' },
  { name: 'form', story: 'examples-form--readme' },
  { name: 'hub', story: 'components-scroller--hub' },
  { name: 'section-header', story: 'components-sectionheader--readme' },
  // Окно в верхнем слое — снимаем саму панель, а не корень истории.
  {
    name: 'modal',
    story: 'components-modal--with-form',
    selector: 'dialog[open] .vui-modal__panel',
  },
  { name: 'settings', story: 'components-switch--settings-list' },
  { name: 'button', story: 'components-button--readme' },
  { name: 'shine-button', story: 'components-shinebutton--colors' },
  { name: 'tile-button', story: 'components-tilebutton--gallery' },
  { name: 'list', story: 'components-list--onboarding' },
  { name: 'input-button', story: 'components-input--with-button' },
  { name: 'bento', story: 'components-bento--hobbies' },
  { name: 'progress-bar', story: 'components-progressbar--tones' },
  // Подсказка видна только при наведении, а снимок с обрезкой сбрасывает наведение: показываем её стилем.
  {
    name: 'tooltip',
    story: 'components-tooltip--icon-toolbar',
    selector: '#storybook-root [data-vui-theme] > *',
    style:
      '.vui-tooltip:has([aria-label="Удалить"]) .vui-tooltip__bubble { opacity: 1; visibility: visible; transform: translate(-50%, 0); transition: none; }',
  },
];
// ONLY=tooltip,progress-bar — переснять только эти картинки, остальные не трогать.
const only = process.env.ONLY?.split(',').map((name) => name.trim());
const themes = ['dark', 'light'];
const padding = 24;

const types = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
  '.woff2': 'font/woff2',
};

if (!existsSync(root)) {
  console.error('Нет storybook-static — сначала npm run build:storybook');
  process.exit(1);
}

const server = createServer((req, res) => {
  const path = join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  const file = existsSync(path) && statSync(path).isDirectory() ? join(path, 'index.html') : path;
  if (!file.startsWith(root) || !existsSync(file)) {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' });
  createReadStream(file).pipe(res);
});
await new Promise((done) => server.listen(0, done));
const base = `http://localhost:${server.address().port}`;

const browser = await puppeteer.launch({
  channel: process.env.CHROME_PATH ? undefined : 'chrome',
  executablePath: process.env.CHROME_PATH,
});

try {
  await mkdir(outDir, { recursive: true });
  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 800, deviceScaleFactor: 2 });

  for (const { name, story, selector, style } of shots.filter(
    ({ name }) => !only || only.includes(name),
  )) {
    for (const theme of themes) {
      await page.goto(`${base}/iframe.html?id=${story}&viewMode=story&globals=theme:${theme}`, {
        waitUntil: 'networkidle0',
      });
      const target = await page.waitForSelector(selector ?? '#storybook-root [data-vui-theme] > *');
      await page.evaluate(() => document.fonts.ready);
      if (style) await page.addStyleTag({ content: style });
      const box = await target.evaluate((node, own) => {
        const rects = own ? [] : [...node.children].map((child) => child.getBoundingClientRect());
        if (!rects.length) rects.push(node.getBoundingClientRect());
        const x = Math.min(...rects.map((r) => r.left));
        const y = Math.min(...rects.map((r) => r.top));
        return {
          x,
          y,
          width: Math.max(...rects.map((r) => r.right)) - x,
          height: Math.max(...rects.map((r) => r.bottom)) - y,
        };
      }, Boolean(selector));
      const file = join(outDir, `${name}-${theme}.png`);
      await page.screenshot({
        path: file,
        clip: {
          x: Math.max(box.x - padding, 0),
          y: Math.max(box.y - padding, 0),
          width: box.width + padding * 2,
          height: box.height + padding * 2,
        },
      });
      console.log(file);
    }
  }
} finally {
  await browser.close();
  server.close();
}

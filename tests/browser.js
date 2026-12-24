// Shared by the browser tests: starts the game in Chromium.
const { before, after } = require('node:test');
const { chromium } = require('playwright');
const { serve } = require('./server');

let server, browser, url;
before(async () => {
  server = await serve();
  url = `http://127.0.0.1:${server.address().port}/`;
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
});
after(async () => {
  await browser?.close();
  server?.close();
});

async function open(options = {}) {
  const context = await browser.newContext({ viewport: { width: 1000, height: 760 }, ...options });
  await context.route('**/fonts.googleapis.com/**', route => route.abort());
  const page = await context.newPage();
  page.errors = [];
  page.on('pageerror', error => page.errors.push(error.message));
  await page.goto(url);
  return page;
}
async function newGame(page) {
  await page.frameLocator('#main iframe').locator('#nw').click();
  await page.click('#nw');
  await page.click('#sk'); // the opening scene
}

module.exports = { open, newGame };

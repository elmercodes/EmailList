import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { existsSync } from 'node:fs';
import { copyFile, mkdir, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

import AxeBuilder from '@axe-core/playwright';
import { chromium, expect } from '@playwright/test';
import sharp from 'sharp';
import { optimize } from 'svgo';

const exec = promisify(execFile);
const fixture = `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Browser QA fixture</title>
<style>
  body { margin: 0; font: 16px/1.5 system-ui; color: #17212b; background: #f6f7f9; }
  main { max-width: 36rem; padding: 1.25rem; margin-inline: auto; }
  form { display: grid; gap: .5rem; max-width: 24rem; }
  input, button { font: inherit; min-height: 44px; box-sizing: border-box; }
  :focus-visible { outline: 3px solid #1247a0; outline-offset: 3px; }
  #tile { width: 4rem; height: 2rem; background: #1247a0; transition: transform 100ms; }
  figure { margin: 1rem 0; width: 10rem; height: 5rem; background: #e4eaf0; }
  #fixture-art { width: 100%; height: 100%; object-fit: contain; }
  button:hover + #tile { transform: translateX(5px); }
  @media (prefers-reduced-motion: reduce) { #tile { transition: none; } }
</style>
<main>
  <h1>Browser QA fixture</h1>
  <p>Local verification for a synthetic form.</p>
  <form>
    <label for="sample-email">Synthetic email</label>
    <input id="sample-email" name="email" type="email" required>
    <button type="submit">Run fixture</button>
    <span id="tile" aria-hidden="true"></span>
  </form>
  <p role="status"></p>
  <figure aria-label="Synthetic artwork frame">
    <img id="fixture-art" src="/art-wide.svg" alt="Synthetic dot pattern" width="32" height="16">
    <p id="art-fallback" hidden>Fixture artwork unavailable</p>
  </figure>
</main>
<script>
  const form = document.querySelector('form');
  const status = document.querySelector('[role=status]');
  const art = document.querySelector('#fixture-art');
  art.addEventListener('error', () => {
    art.hidden = true;
    document.querySelector('#art-fallback').hidden = false;
  });
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    try {
      const response = await fetch('/fixture-submit', {
        method: 'POST',
        body: new URLSearchParams(new FormData(form))
      });
      if (!response.ok) throw new Error('Request failed');
      status.textContent = 'Fixture response received';
    } catch {
      status.textContent = 'Fixture network failure';
    }
  });
</script>
</html>`;

const sampleSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="16" viewBox="0 0 32 16">
  <defs><pattern id="dots" width="8" height="8" patternUnits="userSpaceOnUse">
    <circle cx="4" cy="4" r="2" fill="#1247a0"/>
  </pattern></defs>
  <path fill="url(#dots)" d="M0 0h32v16H0z"/>
</svg>`;

async function launchBrowser() {
  const chromiumSandbox = true;
  const args = ['--disable-background-networking'];
  const explicitPath = process.env.KOW_CHROME_PATH;
  if (explicitPath) {
    return {
      browser: await chromium.launch({ executablePath: explicitPath, chromiumSandbox, args }),
      chromePath: explicitPath,
      selection: 'KOW_CHROME_PATH',
    };
  }

  try {
    return {
      browser: await chromium.launch({ channel: 'chrome', chromiumSandbox, args }),
      selection: 'installed Chrome',
    };
  } catch (error) {
    const chromePath = chromium.executablePath();
    if (!existsSync(chromePath)) throw error;
    console.log(`Installed Chrome could not launch. Trying Playwright Chromium. ${error.message.split('\n')[0]}`);
    return {
      browser: await chromium.launch({ executablePath: chromePath, chromiumSandbox, args }),
      chromePath,
      selection: 'Playwright Chromium',
    };
  }
}

async function capture(page, viewport, path) {
  await page.evaluate(() => document.fonts.ready.then(() => {}));
  await page.locator('#fixture-art').evaluate((element) => element.decode());
  const options = { animations: 'disabled', caret: 'hide', scale: 'css' };
  const first = await page.screenshot({ ...options, path });
  const second = await page.screenshot(options);
  assert(first.equals(second), 'Fixture screenshots changed between captures');
  const { format, width, height } = await sharp(first).metadata();
  assert.deepEqual({ format, width, height }, { format: 'png', ...viewport });
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  return first;
}

async function checkBrowser(browser, url, directory) {
  const desktop = { width: 1440, height: 900 };
  const mobile = { width: 390, height: 844 };
  const context = await browser.newContext({ viewport: desktop, reducedMotion: 'reduce' });
  try {
    const page = await context.newPage();
    const pageErrors = [];
    const consoleErrors = [];
    page.on('pageerror', (error) => pageErrors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error') consoleErrors.push(message.text());
    });
    await page.goto(url, { waitUntil: 'load' });
    await expect(page.getByRole('heading', { name: 'Browser QA fixture' })).toBeVisible();
    const original = await capture(page, desktop, join(directory, 'desktop.png'));
    await page.locator('h1').evaluate((heading) => { heading.textContent = 'Fixture changed'; });
    assert(!original.equals(await page.screenshot({ animations: 'disabled', caret: 'hide' })));
    await page.reload({ waitUntil: 'load' });
    await page.setViewportSize(mobile);
    await capture(page, mobile, join(directory, 'mobile.png'));

    const input = page.getByRole('textbox', { name: 'Synthetic email' });
    const submit = page.getByRole('button', { name: 'Run fixture' });
    await page.keyboard.press('Tab');
    await expect(input).toBeFocused();
    await input.fill('invalid');
    await page.keyboard.press('Tab');
    await expect(submit).toBeFocused();
    await page.keyboard.press('Enter');
    assert.equal(await input.evaluate((element) => element.validity.typeMismatch), true);
    await expect(page.getByRole('status')).toBeEmpty();
    assert.equal(await page.locator('#tile').evaluate((element) => getComputedStyle(element).transitionDuration), '0s');

    await input.fill('synthetic@example.test');
    await submit.click();
    await expect(page.getByRole('status')).toHaveText('Fixture response received');
    assert.deepEqual(consoleErrors, []);
    await page.route('**/fixture-submit', (route) => route.abort('failed'));
    const failed = page.waitForEvent('requestfailed', {
      predicate: (request) => new URL(request.url()).pathname === '/fixture-submit',
    });
    await submit.click();
    await failed;
    await expect(page.getByRole('status')).toHaveText('Fixture network failure');

    const frame = page.getByRole('figure', { name: 'Synthetic artwork frame' });
    const art = page.getByRole('img', { name: 'Synthetic dot pattern' });
    const frameBounds = await frame.boundingBox();
    await art.evaluate((element) => { element.src = '/art-tall.svg'; });
    await expect.poll(() => art.evaluate((element) => element.naturalHeight)).toBe(32);
    assert.deepEqual(await frame.boundingBox(), frameBounds);
    await art.evaluate((element) => { element.src = '/art-unavailable.svg'; });
    await expect(page.getByText('Fixture artwork unavailable')).toBeVisible();
    await expect(art).toBeHidden();
    assert.deepEqual(await frame.boundingBox(), frameBounds);
    assert.deepEqual(pageErrors, []);
    console.log(`Playwright ${browser.version()}: desktop and mobile PNGs, screenshot comparison, keyboard, validation, reduced motion, synthetic response, network failure, artwork replacement and fallback. No uncaught page errors.`);

    const scan = () => new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    await page.locator('main').evaluate((main) => {
      const button = document.createElement('button');
      button.id = 'axe-fixture-error';
      main.append(button);
    });
    const broken = await scan();
    assert(broken.violations.some(({ id }) => id === 'button-name'), 'axe missed the intentional violation');
    await page.locator('#axe-fixture-error').evaluate((button) => { button.textContent = 'Named fixture button'; });
    const corrected = await scan();
    assert.deepEqual(corrected.violations.map(({ id }) => id), []);
    console.log(`axe-core ${corrected.testEngine.version}: detected button-name, then found zero violations on the corrected fixture.`);
  } finally {
    await context.close();
  }
}

async function checkLighthouse(url, directory, chromePath) {
  const cli = fileURLToPath(new URL('./node_modules/@lhci/cli/src/cli.js', import.meta.url));
  const config = join(directory, 'lighthouserc.json');
  await writeFile(config, JSON.stringify({ ci: { collect: {
    url: [url], numberOfRuns: 1, chromePath,
    settings: {
      onlyCategories: ['performance', 'accessibility'],
      chromeIgnoreDefaultFlags: true,
      chromeFlags: '--disable-background-networking --disable-extensions --no-first-run',
    },
  } } }));
  try {
    await exec(process.execPath, [cli, 'collect', '--config', config], { cwd: directory, timeout: 90_000 });
  } catch (error) {
    throw new Error(`Lighthouse CI collection failed.\n${error.stdout ?? ''}${error.stderr ?? ''}`, { cause: error });
  }
  const output = join(directory, '.lighthouseci');
  const report = (await readdir(output)).find((file) => /^lhr-.*\.json$/.test(file));
  assert(report, 'Lighthouse CI did not write a JSON report');
  const reportPath = join(output, report);
  const { runtimeError, requestedUrl, audits, lighthouseVersion } = JSON.parse(await readFile(reportPath, 'utf8'));
  assert(!runtimeError, runtimeError?.message);
  assert.equal(requestedUrl, url);
  for (const metric of ['largest-contentful-paint', 'cumulative-layout-shift', 'total-blocking-time']) {
    assert(Number.isFinite(audits[metric]?.numericValue), `Missing Lighthouse lab metric ${metric}`);
  }
  console.log(`Lighthouse ${lighthouseVersion}: collected a local performance and accessibility report.`);
  return reportPath;
}

async function checkAssets() {
  const svg = optimize(sampleSvg, { plugins: ['preset-default'] }).data;
  assert.match(svg, /viewBox="0 0 32 16"/);
  const id = svg.match(/<pattern\b[^>]*\bid="([^"]+)"/)?.[1];
  assert(id && svg.includes(`url(#${id})`), 'SVGO broke the pattern reference');
  for (const format of ['webp', 'avif']) {
    const { data, info } = await sharp(Buffer.from(svg)).resize(16, 8).toFormat(format)
      .toBuffer({ resolveWithObject: true });
    const { width, height, hasAlpha, compression } = await sharp(data).metadata();
    if (format === 'avif') {
      assert.equal(info.format, 'heif');
      assert.equal(compression, 'av1');
      assert.equal(data.toString('ascii', 8, 12), 'avif');
    } else {
      assert.equal(info.format, 'webp');
    }
    assert.deepEqual({ width, height, hasAlpha }, { width: 16, height: 8, hasAlpha: true });
  }
  console.log('Sharp and SVGO: WebP and AVIF alpha preserved, SVG viewBox and pattern reference intact.');
}

const work = await mkdtemp(join(tmpdir(), 'kow-smoke-'));
const server = createServer((request, response) => {
  if (request.method === 'POST' && request.url === '/fixture-submit') {
    request.resume();
    response.writeHead(200, { 'Content-Type': 'text/plain' }).end('Synthetic response');
  } else if (request.method === 'GET' && request.url === '/') {
    response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }).end(fixture);
  } else if (request.method === 'GET' && request.url === '/art-wide.svg') {
    response.writeHead(200, { 'Content-Type': 'image/svg+xml' }).end(sampleSvg);
  } else if (request.method === 'GET' && request.url === '/art-tall.svg') {
    const tallSvg = sampleSvg.replace('width="32" height="16" viewBox="0 0 32 16"', 'width="16" height="32" viewBox="0 0 16 32"')
      .replace('M0 0h32v16H0z', 'M0 0h16v32H0z');
    response.writeHead(200, { 'Content-Type': 'image/svg+xml' }).end(tallSvg);
  } else {
    response.writeHead(request.url === '/favicon.ico' ? 204 : 404).end();
  }
});

try {
  await new Promise((ready, fail) => {
    server.once('error', fail);
    server.listen(0, '127.0.0.1', ready);
  });
  const url = `http://127.0.0.1:${server.address().port}/`;
  const { browser, chromePath, selection } = await launchBrowser();
  console.log(`Browser: ${selection}, Chromium sandbox enabled.`);
  try {
    await checkBrowser(browser, url, work);
  } finally {
    await browser.close();
  }
  const report = await checkLighthouse(url, work, chromePath);
  await checkAssets();
  if (process.env.KOW_SMOKE_ARTIFACTS) {
    const output = resolve(process.env.KOW_SMOKE_ARTIFACTS);
    await mkdir(output, { recursive: true });
    await Promise.all([
      copyFile(join(work, 'desktop.png'), join(output, 'desktop.png')),
      copyFile(join(work, 'mobile.png'), join(output, 'mobile.png')),
      copyFile(report, join(output, 'lighthouse.json')),
    ]);
    console.log(`QA evidence: ${output}`);
  }
} finally {
  await new Promise((closed) => server.close(closed));
  await rm(work, { recursive: true, force: true });
}

import { test, expect } from '@playwright/test';

test('English direct navigation, refresh and browser history stay synchronized', async ({ page }) => {
  const response = await page.goto('./en/');
  expect(response?.status()).toBe(200);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page).toHaveTitle(/Practical software/);
  await page.reload();
  await expect(page.locator('h1')).toContainText('Make your website');
  await page.getByRole('button', { name: 'Español', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await page.goBack();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('contact links and section anchors resolve without runtime or asset errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => { if (response.status() >= 400) errors.push(response.url()); });
  await page.goto('./');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('.footer-links a[href^="mailto:"]')).toHaveAttribute('href', 'mailto:monkeyforge.dev@gmail.com');
  await expect(page.locator('.footer-links a[href*="linkedin.com"]')).toHaveAttribute('href', 'https://www.linkedin.com/company/monkeyforge/');
  for (const href of await page.locator('a[href^="#"]').evaluateAll(links => links.map(link => link.getAttribute('href')!))) {
    await expect(page.locator(href)).toHaveCount(1);
  }
  await page.locator('#contact').scrollIntoViewIfNeeded();
  await page.waitForTimeout(1000);
  for (const image of await page.locator('img').all()) {
    await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
  }
  expect(errors).toEqual([]);
});

for (const width of [320, 375, 768, 1024, 1440]) {
  test('layout, footer alignment and navigation at ' + width + 'px', async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('./');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    if (width <= 850) {
      await page.getByRole('button', { name: 'Menú', exact: true }).click();
      await expect(page.locator('#main-nav')).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(page.locator('#main-nav')).toBeHidden();
      await expect(page.locator('.menu-toggle')).toBeFocused();
    }
    await page.locator('footer').scrollIntoViewIfNeeded();
    await expect(page.locator('footer')).toBeVisible();
    const boxes = await page.locator('.footer-links > a').evaluateAll(links =>
      links.map(link => { const r = link.getBoundingClientRect(); return { top: r.top, center: r.top + r.height / 2 }; }));
    for (let i = 1; i < boxes.length; i++) {
      if (Math.abs(boxes[i].top - boxes[i - 1].top) < 10) expect(Math.abs(boxes[i].center - boxes[i - 1].center)).toBeLessThan(1);
    }
    await page.screenshot({ path: 'test-results/footer-' + width + '.png' });
  });
}

test('scroll reveals sections and typing can pause; reduced motion stays readable', async ({ page }) => {
  await page.goto('./');
  await page.locator('#services').scrollIntoViewIfNeeded();
  await expect(page.locator('#services')).toHaveClass(/is-visible/);
  await page.locator('h1').scrollIntoViewIfNeeded();
  await page.getByRole('button', { name: 'Pausar animación del título' }).click();
  const hidden = await page.locator('.typing-hidden').count();
  await page.waitForTimeout(600);
  expect(await page.locator('.typing-hidden').count()).toBe(hidden);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('.typing-toggle')).toHaveCount(0);
  await expect(page.locator('.typing-hidden')).toHaveCount(0);
});

test('contact requires a name, business and problem and validates website URLs', async ({ page }) => {
  await page.goto('./');
  const form = page.locator('.contact-form');
  expect(await form.evaluate((element: HTMLFormElement) => element.checkValidity())).toBe(false);
  await form.locator('[name="name"]').fill('Ana');
  await form.locator('[name="company"]').fill('Taller');
  await form.locator('[name="problem"]').fill('El catálogo no abre en móvil.');
  await form.locator('[name="website"]').fill('invalid-url');
  expect(await form.evaluate((element: HTMLFormElement) => element.checkValidity())).toBe(false);
  await form.locator('[name="website"]').fill('https://example.com/');
  expect(await form.evaluate((element: HTMLFormElement) => element.checkValidity())).toBe(true);
});

test('typing cursor blinks during the reading pause without extending above its line', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto('./en/');
  await expect(page.locator('.typing-hidden')).toHaveCount(0, { timeout: 10000 });
  const cursor = page.locator('.typing-cursor');
  await expect(cursor).toHaveCount(1);
  const geometry = await cursor.evaluate(element => {
    const style = getComputedStyle(element);
    const rect = element.getBoundingClientRect();
    const title = element.closest('.typing-title')!;
    const lastCharacter = title.querySelector('.typing-letters')!.lastElementChild!;
    const range = document.createRange();
    range.selectNodeContents(lastCharacter);
    const characterRect = range.getBoundingClientRect();
    return {
      height: parseFloat(style.height),
      fontSize: parseFloat(getComputedStyle(element).fontSize),
      top: rect.top,
      characterTop: characterRect.top,
      bottom: rect.bottom,
      characterBottom: characterRect.bottom,
      animation: style.animationName,
    };
  });
  expect(geometry.height).toBeLessThan(geometry.fontSize);
  expect(geometry.top).toBeGreaterThanOrEqual(geometry.characterTop);
  expect(geometry.bottom).toBeLessThanOrEqual(geometry.characterBottom);
  expect(geometry.animation).toBe('typing-caret-blink');
  await page.waitForTimeout(1500);
  await expect(page.locator('.typing-hidden')).toHaveCount(0);
  await page.screenshot({ path: 'test-results/typing-cursor.png' });
});

for (const width of [375, 1440]) {
  test('navbar stays above scrolling content and leaves anchors visible at ' + width + 'px', async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('./');
    if (width <= 850) await page.getByRole('button', { name: 'Menú', exact: true }).click();
    await page.locator('#main-nav a[href="#about"]').click();
    await expect(page).toHaveURL(/#about$/);
    const layout = await page.evaluate(() => {
      const header = document.querySelector('.site-header')!;
      const rect = header.getBoundingClientRect();
      const title = document.querySelector('#about-title')!.getBoundingClientRect();
      return {
        top: rect.top,
        bottom: rect.bottom,
        titleTop: title.top,
        scrolled: window.scrollY,
        onTop: header.contains(document.elementFromPoint(20, 20)),
      };
    });
    expect(layout.scrolled).toBeGreaterThan(0);
    expect(layout.top).toBe(0);
    expect(layout.titleTop).toBeGreaterThanOrEqual(layout.bottom);
    expect(layout.onTop).toBe(true);
  });
}

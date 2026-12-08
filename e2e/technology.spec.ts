import { test, expect } from '@playwright/test';
import { technologyCopy, technologyGroups } from '../src/content/technology';

for (const locale of ['es', 'en'] as const) {
  for (const width of [320, 375, 768, 1024, 1440]) {
    test('technology section in ' + locale + ' at ' + width + 'px', async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: width === 320 ? 'light' : 'dark' });
      const failed: string[] = [];
      page.on('response', response => { if (response.status() >= 400 && response.url().includes('/technology/')) failed.push(response.url()); });
      await page.goto(locale === 'en' ? './en/' : './');
      const section = page.getByRole('region', { name: technologyCopy[locale].heading });
      await section.scrollIntoViewIfNeeded();
      await expect(section).toBeVisible();
      expect(await section.evaluate(element =>
        element.previousElementSibling?.id === 'services' && element.nextElementSibling?.id === 'approach')).toBe(true);
      await expect(section.getByRole('heading', { level: 2 })).toHaveText(technologyCopy[locale].heading);
      await expect(section.locator('.technology-closing')).toHaveText(technologyCopy[locale].closing);
      await expect(section.getByRole('heading', { level: 3 })).toHaveCount(8);
      await expect(section.getByRole('list')).toHaveCount(8);
      await expect(section.getByRole('heading', { level: 4 })).toHaveCount(0);
      for (const group of technologyGroups) {
        await expect(section.getByRole('heading', { name: group.label[locale], exact: true })).toBeVisible();
        for (const technology of group.technologies) {
          const groupElement = section.getByRole('heading', { name: group.label[locale], exact: true }).locator('..');
          await expect(groupElement.getByText(technology.name, { exact: true })).toBeVisible();
        }
      }
      const accessibleContent = await section.ariaSnapshot();
      expect(accessibleContent).toContain('GitHub Actions');
      expect(accessibleContent).toContain('Playwright');
      expect(accessibleContent).not.toContain('img');
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
      await expect(section.locator('.technology-icon')).toHaveCount(technologyGroups.flatMap(group => group.technologies).filter(technology => technology.icon).length);
      const colors = await section.locator('.technology-icon').evaluateAll(icons => icons.map(icon => getComputedStyle(icon).backgroundColor));
      expect(new Set(colors).size).toBe(1);
      expect(failed).toEqual([]);
      if (width === 320 || width === 1440) {
        await section.screenshot({
          path: 'test-results/technology-' + locale + '-' + width + '.png',
          style: '.site-header, .skip-link { visibility: hidden !important; }',
        });
      }
    });
  }
}

test('categories reveal on scroll and technology hover stays subtle', async ({ page }) => {
  await page.goto('./');
  const groups = page.locator('.technology-group');
  for (const group of await groups.all()) {
    await group.scrollIntoViewIfNeeded();
    await expect(group).toHaveClass(/is-in-view/);
    await expect(group).toHaveCSS('opacity', '1');
  }
  const item = groups.last().locator('li').first();
  await item.hover();
  await expect(item).toHaveCSS('transform', 'matrix(1, 0, 0, 1, 0, -2)');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(item).toHaveCSS('transform', 'none');
});

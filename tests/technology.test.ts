import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { technologyCopy, technologyGroups } from '../src/content/technology';

describe('technology content', () => {
  it('excludes technologies still being consolidated and keeps experience levels consistent', () => {
    const technologies = technologyGroups.flatMap(group => group.technologies);
    const names = new Set(technologies.map(technology => technology.name));
    for (const excluded of ['WordPress', 'WooCommerce', 'Shopify', 'Recurrente']) expect(names.has(excluded)).toBe(false);
    const primaryNames = [...new Set(technologies.filter(technology => technology.level === 'primary').map(technology => technology.name))];
    expect(primaryNames.sort()).toEqual(['Vue.js', 'React', 'Python', 'Go', 'PostgreSQL', 'Docker', 'Linux', 'AWS', 'Cypress', 'FastAPI', 'Neo4j'].sort());
    expect(new Set(technologyGroups.map(group => group.id)).size).toBe(8);
    for (const name of names) expect(new Set(technologies.filter(technology => technology.name === name).map(technology => technology.level)).size).toBe(1);
  });

  it('keeps both locales complete without empty public lists', () => {
    for (const locale of ['es', 'en'] as const) {
      expect(technologyCopy[locale].heading).toBeTruthy();
      expect(technologyCopy[locale].description).toBeTruthy();
      expect(technologyCopy[locale].closing).toBeTruthy();
      expect(technologyCopy[locale].levels.primary).toBeTruthy();
      expect(technologyCopy[locale].levels.complementary).toBeTruthy();
      for (const group of technologyGroups) {
        expect(group.label[locale]).toBeTruthy();
        expect(group.description[locale]).toBeTruthy();
      }
    }
  });

  it('ships every referenced brand icon locally as an SVG without scripts', () => {
    for (const group of technologyGroups) {
      for (const technology of group.technologies) {
        if (!technology.icon) continue;
        const filename = 'public/technology/' + technology.icon + '.svg';
        expect(existsSync(filename)).toBe(true);
        const svg = readFileSync(filename, 'utf8');
        expect(svg).toContain('viewBox="0 0 24 24"');
        expect(svg).not.toMatch(/<script|https?:\/\/(?!www\.w3\.org)/);
      }
    }
  });
});

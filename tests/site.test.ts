import { describe, expect, it } from 'vitest';
import { content, contactEmail, localeFromPath } from '../src/content/site';
import { buildMailto } from '../src/content/contact';
describe('site content', () => {
  it('detects public locales', () => { expect(localeFromPath('/en/')).toBe('en'); expect(localeFromPath('/')).toBe('es'); });
  it('keeps both translations complete', () => { for (const locale of ['es', 'en'] as const) { expect(content[locale].heroTitle.length).toBeGreaterThan(10); expect(content[locale].services).toHaveLength(6); expect(content[locale].steps).toHaveLength(4); } });
  it('builds an encoded email draft without losing inquiry data', () => {
    const inquiry = { name: 'José & Ana', company: 'Taller #1', website: 'https://example.com/?a=1&b=2', problem: 'Catálogo móvil\nNo abre & falla' };
    const url = new URL(buildMailto(contactEmail, inquiry));
    expect(url.protocol).toBe('mailto:');
    expect(url.pathname).toBe('monkeyforge.dev@gmail.com');
    expect(url.searchParams.get('subject')).toBe('Website review · Taller #1');
    expect(url.searchParams.get('body')).toContain(inquiry.problem);
    expect(url.searchParams.get('body')).toContain(inquiry.website);
    expect(url.searchParams.get('body')).toContain(inquiry.name);
  });
});

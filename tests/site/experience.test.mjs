import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';

// Resolve from the repository root; these checks run after the production build.
const root = new URL('../../', import.meta.url);
const output = new URL('dist/', root);
const html = (path) => readFileSync(new URL(path ? `${path}/index.html` : 'index.html', output), 'utf8');
const migrated = ['applied-ai-work', 'driverless-path-planning'];
const slug = 'introduction-to-evals';

for (const prefix of ['', 'it/']) {
  const language = prefix ? 'it' : 'en';
  test(`${language}: experience cards keep the requested order and certification separate`, () => {
    const page = html(`${prefix}experience`);
    const work = page.split('data-experiences')[1].split('id="certifications"')[0];
    const urls = [...work.matchAll(/href="([^\"]+)"/g)].map(match => match[1]);
    assert.deepEqual(urls, ['applied-ai-work', 'driverless-path-planning', 'thinking-flows'].map(slug => `/${prefix}experience/${slug}`));
    const certificate = page.split('data-certifications')[1];
    assert.ok(certificate.includes(`/${prefix}experience/certifications/${slug}`));
    assert.ok(certificate.includes('/assets/certifications/anthropic.webp'));
    assert.ok(!certificate.includes('/assets/certifications/introduction-to-evals.webp'));
  });

  test(`${language}: moved entries leave the project cards and Home still has three projects`, () => {
    const listing = html(`${prefix}projects`).split('class="grid grid-3"')[1];
    const home = html(prefix ? 'it' : '');
    for (const slug of migrated) {
      assert.ok(!listing.includes(`/projects/${slug}`));
      assert.ok(!home.includes(`/projects/${slug}`));
    }
    assert.equal((home.match(/class="project-card /g) ?? []).length, 3);
  });

  test(`${language}: previous project URLs redirect to the correct language`, () => {
    for (const slug of migrated) {
      const redirect = html(`${prefix}projects/${slug}`);
      assert.ok(redirect.includes(`content="0;url=/${prefix}experience/${slug}"`));
      assert.ok(redirect.includes('name="robots" content="noindex"'));
      assert.ok(existsSync(new URL(`${prefix}experience/${slug}/index.html`, output)));
    }
  });

  test(`${language}: certification detail shows the badge, complete credential and verification link`, () => {
    const detail = html(`${prefix}experience/certifications/${slug}`);
    assert.ok(detail.includes('class="badge" src="/assets/certifications/introduction-to-evals.webp"'));
    assert.ok(!detail.includes('src="/assets/certifications/anthropic.webp"'));
    assert.ok(detail.includes('404e53ce356a710e525c490348701dba'));
    assert.ok(detail.includes('href="https://academy.claude.com/verify/404e53ce356a710e525c490348701dba"'));
    assert.ok(detail.includes(prefix ? 'Novembre 2026' : 'November 2026'));
  });

  test(`${language}: experience types and internship date remain explicit`, () => {
    const university = html(`${prefix}experience/driverless-path-planning`);
    assert.ok(university.includes(prefix ? 'non retribuita' : 'unpaid university team'));
    const internship = html(`${prefix}experience/thinking-flows`);
    assert.ok(internship.includes(prefix ? 'Maggio 2019' : 'May 2019'));
    assert.ok(internship.includes('Thinking Flows'));
    assert.ok(internship.includes('/assets/experience/thinking-flows.webp'));
  });

  test(`${language}: navigation places Experience after About, with localized detail navigation`, () => {
    const detail = html(`${prefix}experience/applied-ai-work`);
    const nav = detail.match(/<div class="nav-links"[\s\S]*?<\/div>/)?.[0];
    const urls = [...nav.matchAll(/href="([^\"]+)"/g)].map(match => match[1]);
    assert.deepEqual(urls, ['', 'about', 'experience', 'projects', 'archive', 'contact'].map(path => prefix ? `/it${path ? `/${path}` : ''}` : `/${path}`));
    assert.ok(detail.includes(`href="/${prefix}experience" aria-current="page"`));
    assert.ok(detail.includes(prefix ? '/experience/applied-ai-work?lang=en' : '/it/experience/applied-ai-work?lang=it'));
  });
}

test('every internal link and local image in the build resolves, including the legacy redirects', () => {
  function scan(dir) { return readdirSync(dir, { withFileTypes: true }).flatMap(entry => entry.isDirectory() ? scan(join(dir, entry.name)) : [join(dir, entry.name)]); }
  for (const file of scan(output.pathname).filter(path => path.endsWith('.html'))) {
    const page = readFileSync(file, 'utf8');
    for (const match of page.matchAll(/(?:href|src)="(\/(?!\/)[^\"]*)"/g)) {
      const path = new URL(match[1].replaceAll('&amp;', '&'), 'https://example.com').pathname;
      const target = join(output.pathname, decodeURIComponent(path));
      assert.ok(existsSync(target) || existsSync(join(target, 'index.html')), `${file}: ${path}`);
    }
  }
});

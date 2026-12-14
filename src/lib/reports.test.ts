// The /reports registry validator. Each failure below is silent at runtime — a download
// that 404s, a size that lies to a reader on a metered connection, a cover that falls back
// to /og-image.png, a blank Arabic card, a graphic document with no warning in front of it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { REPORTS } from '../data/reports.ts';

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const PUBLIC = join(REPO, 'public');
const manifest = JSON.parse(
  readFileSync(join(REPO, 'src', 'generated', 'blog-images.json'), 'utf8'),
) as Record<string, { widths: number[] }>;
const LOCALES = ['en', 'ar', 'fr'] as const;
const ARABIC = /[؀-ۿ]/;

test('the registry is populated and slugs are unique', () => {
  assert.ok(REPORTS.length > 0);
  const slugs = REPORTS.map((r) => r.slug);
  assert.equal(new Set(slugs).size, slugs.length, 'duplicate slug');
});

for (const r of REPORTS) {
  test(`${r.slug}: files live in its own folder and exist`, () => {
    assert.match(r.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    for (const url of [r.file, r.cover]) {
      assert.ok(url.startsWith(`/reports/${r.slug}/`), `${url} is outside /reports/${r.slug}/`);
      assert.ok(existsSync(join(PUBLIC, url)), `missing on disk: public${url}`);
    }
    assert.match(r.file, new RegExp(`\\.${r.docLang}\\.pdf$`), 'the PDF name must declare its language');
  });

  test(`${r.slug}: the stated size is the real size`, () => {
    assert.equal(statSync(join(PUBLIC, r.file)).size, r.bytes, 'update `bytes` in src/data/reports.ts');
    assert.ok(r.pages >= 1);
  });

  test(`${r.slug}: the cover has responsive variants`, () => {
    assert.ok(manifest[r.cover]?.widths?.length, `run: node scripts/gen-image-variants.mjs ${r.slug}`);
  });

  test(`${r.slug}: copy is complete in all three languages`, () => {
    for (const l of LOCALES) {
      const c = r.copy[l];
      for (const k of ['title', 'kind', 'author', 'coverage', 'summary'] as const) {
        assert.ok(c[k]?.trim(), `${l}.${k} is empty`);
      }
      assert.equal(Boolean(c.subtitle), Boolean(r.copy.en.subtitle), `${l}.subtitle must match en`);
      assert.equal(Boolean(c.note), Boolean(r.copy.en.note), `${l}.note must match en`);
    }
    for (const k of ['title', 'summary'] as const) {
      assert.match(r.copy.ar[k], ARABIC, `ar.${k} has no Arabic script`);
      assert.notEqual(r.copy.fr[k], r.copy.en[k], `fr.${k} is the English text`);
    }
  });

  test(`${r.slug}: a graphic document carries a warning in every language`, () => {
    for (const l of LOCALES) {
      if (r.graphic) assert.ok(r.copy[l].warning?.trim(), `${l}.warning is required when graphic`);
      else assert.equal(r.copy[l].warning, undefined, `${l}.warning set on a non-graphic report`);
    }
  });
}

test('graphic PDFs are kept out of search results (vercel.json X-Robots-Tag)', () => {
  const cfg = JSON.parse(readFileSync(join(REPO, 'vercel.json'), 'utf8')) as {
    headers: { source: string; headers: { key: string; value: string }[] }[];
  };
  const rules = cfg.headers.filter((h) =>
    h.headers.some((x) => x.key === 'X-Robots-Tag' && /noindex/.test(x.value)),
  );
  for (const r of REPORTS.filter((x) => x.graphic)) {
    const covered = rules.some((h) => new RegExp(`^${h.source.replace(/\(\.\*\)/g, '.*')}$`).test(r.file));
    assert.ok(covered, `${r.file} has no noindex header — a search result would bypass the warning`);
  }
});

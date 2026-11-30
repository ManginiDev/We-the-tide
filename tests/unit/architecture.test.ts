/**
 * Enforces the layer rules (no ESLint in this project, so this test is the guard):
 *   core     → core only, no Svelte
 *   i18n     → i18n only
 *   ui       → ui only (no game knowledge)
 *   features → core, i18n, ui, and their own folder — never another feature
 *   dev      → core, i18n, ui
 *   apps     → anything; nothing imports apps
 *   tests (*.test.ts) may also import the feature registry ($src/features)
 * Plus naming and registration checks for auto-discovered files.
 */
import { describe, expect, test } from 'bun:test';
import { Glob } from 'bun';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { en } from '$src/i18n/en';

const SRC = resolve(import.meta.dir, '../../src');
const files = [...new Glob('**/*.{ts,svelte}').scanSync(SRC)].map((f) => f.split(sep).join('/'));
const read = (rel: string) => readFileSync(join(SRC, rel), 'utf8');

function layerOf(rel: string): string {
  const [top, second] = rel.split('/');
  if (top === 'features') return !second || second === 'index.ts' ? 'features-index' : `features:${second}`;
  return top ?? '';
}

function importsOf(code: string): string[] {
  const re = /(?:import|export)\s[^'"]*?from\s*['"]([^'"]+)['"]|import\s*['"]([^'"]+)['"]|import\(\s*['"]([^'"]+)['"]\s*\)/g;
  return [...code.matchAll(re)].map((m) => m[1] ?? m[2] ?? m[3]!).filter(Boolean);
}

/** Returns the target's src-relative path, or null for npm packages. */
function resolveImport(fromRel: string, spec: string): string | null {
  if (spec.startsWith('$src/')) return spec.slice(5);
  if (spec.startsWith('.')) return relative(SRC, resolve(SRC, dirname(fromRel), spec)).split(sep).join('/');
  return null;
}

function allowed(from: string, to: string): boolean {
  if (to === 'apps') return from === 'apps';
  switch (from) {
    case 'core':
      return to === 'core';
    case 'i18n':
      return to === 'i18n';
    case 'ui':
      return to === 'ui';
    case 'dev':
      return ['core', 'i18n', 'ui'].includes(to);
    case 'features-index':
      return to.startsWith('features:');
    case 'apps':
      return true;
    default:
      return from.startsWith('features:') && (['core', 'i18n', 'ui'].includes(to) || to === from);
  }
}

describe('layer rules', () => {
  const violations: string[] = [];
  for (const rel of files) {
    const from = layerOf(rel);
    for (const spec of importsOf(read(rel))) {
      if (from === 'core' && (spec === 'svelte' || spec.startsWith('svelte/') || spec.endsWith('.svelte'))) {
        violations.push(`${rel} → ${spec} (core must not use Svelte)`);
        continue;
      }
      const target = resolveImport(rel, spec);
      if (target === null) continue;
      const to = layerOf(target);
      // Tests may load the whole feature registry, since features register themselves on import.
      if (to === 'features-index' && rel.endsWith('.test.ts')) continue;
      if (!allowed(from, to)) violations.push(`${rel} → ${spec} (${from} may not import ${to})`);
    }
  }

  test('no forbidden imports', () => {
    expect(violations).toEqual([]);
  });
});

describe('auto-discovered files', () => {
  test('*.wiki.svelte only lives in features/ or apps/wiki/pages/', () => {
    const wrong = files.filter(
      (f) => f.endsWith('.wiki.svelte') && !f.startsWith('features/') && !f.startsWith('apps/wiki/pages/'),
    );
    expect(wrong).toEqual([]);
  });

  test('*.demo.svelte only lives in ui/', () => {
    expect(files.filter((f) => f.endsWith('.demo.svelte') && !f.startsWith('ui/'))).toEqual([]);
  });

  test('no misnamed discovery files (case matters)', () => {
    expect(files.filter((f) => /\.(wiki|demo)\.svelte$/i.test(f) && !/\.(wiki|demo)\.svelte$/.test(f))).toEqual([]);
  });

  const featureDirs = readdirSync(join(SRC, 'features'), { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);
  const registry = read('features/index.ts');

  for (const name of featureDirs) {
    test(`feature "${name}" has index.ts, a wiki page, and is registered`, () => {
      expect(existsSync(join(SRC, 'features', name, 'index.ts'))).toBe(true);
      expect(files.some((f) => f.startsWith(`features/${name}/`) && f.endsWith('.wiki.svelte'))).toBe(true);
      expect(registry).toContain(`'./${name}'`);
    });
  }

  const componentDirs = readdirSync(join(SRC, 'ui'), { withFileTypes: true })
    .filter((d) => d.isDirectory() && existsSync(join(SRC, 'ui', d.name, `${d.name}.svelte`)))
    .map((d) => d.name);

  for (const name of componentDirs) {
    test(`ui component "${name}" has a demo`, () => {
      expect(existsSync(join(SRC, 'ui', name, `${name}.demo.svelte`))).toBe(true);
    });
  }
});

describe('i18n', () => {
  test("every literal t('key') exists in en.ts", () => {
    const missing: string[] = [];
    for (const rel of files) {
      for (const m of read(rel).matchAll(/\bt\(\s*'([^'`$]+)'/g)) {
        if (!(m[1]! in en)) missing.push(`${rel}: ${m[1]}`);
      }
    }
    expect(missing).toEqual([]);
  });
});

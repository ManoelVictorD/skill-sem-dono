import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { FRESCOR, REGRAS } from '../src/lib/dados.js';

const ler = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

describe('estatico', () => {
  it('canario A49 plantado no README e no THREAT-MODEL, identico', () => {
    const re = /https:\/\/[A-Za-z0-9.-]*canarytokens\.[A-Za-z]+\/[A-Za-z0-9/._-]*/;
    const a = ler('README.md').match(re);
    const b = ler('THREAT-MODEL.md').match(re);
    expect(a).not.toBeNull(); expect(b).not.toBeNull(); expect(a[0]).toBe(b[0]);
  });
  it('sem travessao nos materiais principais', () => {
    for (const p of ['README.md', 'THREAT-MODEL.md', 'index.html']) {
      expect(ler(p)).not.toContain('\u2014');
    }
  });
  it('frescor valido e fonte com data em cada regra', () => {
    expect(FRESCOR.validoAte >= '2026-12-31').toBe(true);
    for (const regra of Object.values(REGRAS)) {
      expect(regra.fonte.length).toBeGreaterThan(10);
      expect(regra.dataFonte).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });
  it('workflows pinados por SHA', () => {
    const dir = new URL('../.github/workflows/', import.meta.url);
    for (const nome of readdirSync(dir)) {
      if (!nome.endsWith('.yml')) continue;
      const texto = readFileSync(new URL(nome, dir), 'utf8');
      for (const linha of texto.split('\n')) {
        if (linha.trim().startsWith('#')) continue;
        const m = linha.match(/uses:\s*([^\s#]+)/);
        if (m && !m[1].startsWith('./')) expect(m[1]).toMatch(/@[0-9a-f]{40}$/);
      }
    }
  });
  it('nome do repositorio consistente', () => {
    expect(ler('package.json')).toContain('skill-sem-dono');
    expect(ler('index.html')).toContain('skill-sem-dono');
  });
});

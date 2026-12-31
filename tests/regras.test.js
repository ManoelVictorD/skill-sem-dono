
import { describe, it, expect } from 'vitest';
import { avaliar, extrairReferencias, validarEntrada, formatarData } from '../src/lib/regras.js';
import { EXEMPLO } from '../src/lib/dados.js';
import { normalizarEntrada } from '../src/lib/validators.js';
describe('skill sem dono', () => {
  it('exemplo extrai referencias e bloqueia sem pin', () => {
    const r = avaliar(EXEMPLO, '2026-12-27');
    expect(r.ok).toBe(true); expect(r.veredito).toBe('bloquear-ate-conferir');
    expect(Number(r.metricas[0].valor)).toBeGreaterThanOrEqual(4);
  });
  it('referencia fixada e reconhecida', () => {
    const refs = extrairReferencias('npm install pacote@1.2.3');
    expect(refs[0].fixada).toBe(true);
    expect(extrairReferencias('texto sem comando')).toEqual([]);
  });
  it('validacao', () => {
    expect(validarEntrada({ skill: 'ola', origem: 'terceiro' }).length).toBeGreaterThan(0);
    expect(formatarData('2026-12-15')).toBe('15/12/2026');
    expect(normalizarEntrada(EXEMPLO)).toEqual(EXEMPLO);
  });
});

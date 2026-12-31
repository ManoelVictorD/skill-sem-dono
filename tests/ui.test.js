// @vitest-environment jsdom
import { describe, it, expect } from 'vitest';
import { montarResultado, montarVazio, montarErro, montarCarregando, montarSalvos } from '../src/ui.js';
import { avaliar } from '../src/lib/regras.js';
import { EXEMPLO } from '../src/lib/dados.js';

describe('ui', () => {
  it('monta resultado do exemplo com veredito e metricas', () => {
    const r = avaliar(EXEMPLO, '2026-12-27');
    expect(r.ok).toBe(true);
    const no = montarResultado(document, EXEMPLO, r, { onSalvar: () => {} });
    expect(no.querySelector('.veredito-titulo').textContent).toBe(r.rotulo);
    expect(no.querySelectorAll('.metrica').length).toBe(r.metricas.length);
    expect(no.querySelectorAll('.sinal').length).toBe(r.sinais.length);
  });
  it('texto hostil nao vira marcacao', () => {
    const r = avaliar(EXEMPLO, '2026-12-27');
    r.textoPronto = '<img src=x onerror=alert(1)>';
    const no = montarResultado(document, EXEMPLO, r, {});
    expect(no.querySelector('img')).toBeNull();
    expect(no.querySelector('.texto-pronto').textContent).toContain('<img');
  });
  it('estados vazio, erro, carregando e salvos', () => {
    expect(montarVazio(document).textContent).toContain('Nenhuma');
    expect(montarErro(document, ['faltou']).getAttribute('role')).toBe('alert');
    expect(montarCarregando(document).getAttribute('aria-busy')).toBe('true');
    expect(montarSalvos(document, [], {}).textContent).toContain('Nada salvo');
    const salvos = montarSalvos(document, [{ id: '1', rotulo: 'Caso', entrada: EXEMPLO }], { onAbrir: () => {}, onApagar: () => {} });
    expect(salvos.querySelectorAll('button').length).toBe(2);
  });
});

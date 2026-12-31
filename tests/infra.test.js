import { describe, it, expect } from 'vitest';
import { lerCasos, salvarCaso, apagarCaso, exportarCasos, importarCasos } from '../src/lib/store.js';
import { atualizarSelo, pedirPersistencia, estimativaDeUso, registrarSyncPeriodico } from '../src/lib/pwa.js';
import { EXEMPLO } from '../src/lib/dados.js';

function storageFalso() {
  const mapa = new Map();
  return { getItem: (k) => mapa.get(k) ?? null, setItem: (k, v) => mapa.set(k, v), mapa };
}
describe('store', () => {
  it('salva, le, apaga, exporta e importa', () => {
    const s = storageFalso();
    expect(lerCasos(s)).toEqual([]);
    const r = salvarCaso(s, { id: 'a', rotulo: 'Caso', salvoEm: '2026-12-31', entrada: EXEMPLO });
    expect(r.ok).toBe(true); expect(lerCasos(s)).toHaveLength(1);
    const exp = exportarCasos(lerCasos(s));
    const imp = importarCasos(exp); expect(imp.ok).toBe(true); expect(imp.casos).toHaveLength(1);
    expect(apagarCaso(s, 'a').ok).toBe(true); expect(lerCasos(s)).toEqual([]);
  });
  it('rejeita invalido, corrompido e gigante', () => {
    const s = storageFalso();
    expect(salvarCaso(s, { entrada: {} }).ok).toBe(false);
    s.mapa.set([...s.mapa.keys()][0] || 'x', 'lixo');
    expect(importarCasos('lixo').ok).toBe(false);
    expect(importarCasos('{}').ok).toBe(false);
    expect(importarCasos('x'.repeat(200001)).ok).toBe(false);
    expect(importarCasos(null).ok).toBe(false);
    const quebrado = { getItem: () => '{', setItem: () => { throw new Error('cheio'); } };
    expect(lerCasos(quebrado)).toEqual([]);
    expect(salvarCaso(quebrado, { id: 'b', entrada: EXEMPLO }).ok).toBe(false);
  });
});
describe('pwa', () => {
  it('selo com e sem suporte', async () => {
    expect(await atualizarSelo(null, 1)).toBe('sem-suporte');
    expect(await atualizarSelo({ setAppBadge: async () => {} }, 2)).toBe('selo');
    expect(await atualizarSelo({ setAppBadge: async () => {}, clearAppBadge: async () => {} }, 0)).toBe('limpo');
    expect(await atualizarSelo({ setAppBadge: async () => { throw new Error('x'); } }, 1)).toBe('erro');
  });
  it('persistencia e estimativa', async () => {
    expect(await pedirPersistencia(null)).toBe('sem-suporte');
    expect(await pedirPersistencia({ persisted: async () => true, persist: async () => true })).toBe('ja-persistente');
    expect(await pedirPersistencia({ persist: async () => true })).toBe('concedida');
    expect(await pedirPersistencia({ persist: async () => false })).toBe('negada');
    expect(await pedirPersistencia({ persist: async () => { throw new Error('x'); } })).toBe('erro');
    expect(await estimativaDeUso(null)).toBeNull();
    expect(await estimativaDeUso({ estimate: async () => ({ usage: 5, quota: 9 }) })).toEqual({ uso: 5, cota: 9 });
    expect(await estimativaDeUso({ estimate: async () => ({}) })).toEqual({ uso: 0, cota: 0 });
    expect(await estimativaDeUso({ estimate: async () => { throw new Error('x'); } })).toBeNull();
  });
  it('sync periodico', async () => {
    expect(await registrarSyncPeriodico(null, null)).toBe('sem-suporte');
    const reg = { periodicSync: { register: async () => {} } };
    expect(await registrarSyncPeriodico(reg, null)).toBe('registrado');
    expect(await registrarSyncPeriodico(reg, { query: async () => ({ state: 'granted' }) })).toBe('registrado');
    expect(await registrarSyncPeriodico(reg, { query: async () => ({ state: 'denied' }) })).toBe('sem-permissao');
    expect(await registrarSyncPeriodico({ periodicSync: { register: async () => { throw new Error('x'); } } }, null)).toBe('erro');
  });
});

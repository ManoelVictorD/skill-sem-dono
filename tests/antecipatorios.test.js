import { describe, it, expect } from 'vitest';
import { avaliar, extrairReferencias } from '../src/lib/regras.js';

// Testes antecipatorios (A109): metamorfico e combinatorial sobre a
// extracao de referencias instalaveis da skill colada.
describe('antecipatorios das referencias', () => {
  it('metamorfico: repetir a mesma referencia nao duplica o relatorio', () => {
    const uma = extrairReferencias('npm install pacote-exemplo@1.2.3');
    const tres = extrairReferencias(
      'npm install pacote-exemplo@1.2.3\nnpm install pacote-exemplo@1.2.3\nnpx pacote-exemplo@1.2.3',
    );
    expect(uma).toHaveLength(1);
    expect(tres.filter((x) => x.nome === 'pacote-exemplo')).toHaveLength(1);
  });

  it('metamorfico: fixar a versao tira o bloqueio sem apagar a referencia', () => {
    const semPin = avaliar({ skill: 'pip install pacote-sem-pin', origem: 'terceiro' });
    const comPin = avaliar({ skill: 'pip install pacote-sem-pin==2.0.1', origem: 'terceiro' });
    expect(semPin.veredito).toBe('bloquear-ate-conferir');
    expect(comPin.veredito).toBe('conferir-dono');
    expect(comPin.metricas[0].valor).toBe(semPin.metricas[0].valor);
  });

  it('combinatorial: tipo x pin cobre npm, pip, imagem e dominio', () => {
    const texto = [
      'npm install alfa@1.0.0',
      'npx beta',
      'pip install gama==3.2.1',
      'uvx delta',
      'docker pull epsilon:1.4',
      'docker pull zeta',
      'https://eta-exemplo.com/install.sh',
    ].join('\n');
    const refs = extrairReferencias(texto);
    const porNome = Object.fromEntries(refs.map((x) => [x.nome, x.fixada]));
    expect(porNome).toMatchObject({
      alfa: true, beta: false, gama: true, delta: false,
      epsilon: true, zeta: false,
    });
    expect(refs.some((x) => x.tipo === 'dominio')).toBe(true);
  });

  it('golden: relatorio pronto de skill sem pin nao muda sem revisao', () => {
    const r = avaliar({ skill: 'npm install pacote-sem-pin', origem: 'oficial' });
    expect(r.textoPronto).toBe('Skill conferida sem executar: 1 referencia(s), 1 sem pin. Bloquear ate conferir dono e fixar versao. Contexto Project Dibs: 5.183 skills, 2.692 nomes sem dono.');
  });
});

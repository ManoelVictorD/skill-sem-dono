
// regras.js - extracao e classificacao de referencias de skill.
import { REGRAS } from './dados.js';
function dataValida(iso) {
  if (typeof iso !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false;
  const d = new Date(`${iso}T12:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === iso;
}
function diasEntre(deISO, ateISO) {
  return Math.round((Date.parse(`${ateISO}T12:00:00Z`) - Date.parse(`${deISO}T12:00:00Z`)) / 86400000);
}
function somarDias(iso, dias) {
  const d = new Date(`${iso}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + dias);
  return d.toISOString().slice(0, 10);
}
export function formatarData(iso) {
  if (!dataValida(iso)) return 'data nao informada';
  const [a, m, d] = iso.split('-'); return `${d}/${m}/${a}`;
}
const PADROES = [
  ['pacote-npm', /(?:npm\s+(?:install|i)|npx)\s+(?:-y\s+)?(@?[a-z0-9][a-z0-9._/-]*?)(?:@([0-9]+\.[0-9]+\.[0-9]+))?(?:\s|$)/gi],
  ['pacote-pip', /(?:pip\s+install|uvx)\s+([a-z0-9][a-z0-9._-]*?)(?:==([0-9]+\.[0-9]+\.[0-9]+))?(?:\s|$)/gi],
  ['imagem', /docker\s+pull\s+([a-z0-9][a-z0-9._/-]*?)(?::([a-z0-9._-]+))?(?:\s|$)/gi],
  ['dominio', /https?:\/\/([a-z0-9.-]+\.[a-z]{2,})/gi],
];
export function extrairReferencias(texto) {
  const referencias = [];
  const vistos = new Set();
  for (const [tipo, padraoBruto] of PADROES) {
    const padrao = /** @type {RegExp} */ (padraoBruto);
    for (const m of String(texto || '').slice(0, 100000).matchAll(padrao)) {
      const nome = m[1].replace(/[.,;]+$/, '');
      const versao = m[2] || null;
      const chave = `${tipo}:${nome}`;
      if (vistos.has(chave) || nome.length < 2) continue;
      vistos.add(chave);
      referencias.push({ tipo, nome, versao, fixada: Boolean(versao) && versao !== 'latest' });
    }
  }
  return referencias.slice(0, 200);
}
export function validarEntrada(e) {
  if (!e || typeof e !== 'object') return ['Cole a skill.'];
  const erros = [];
  if (!extrairReferencias(e.skill).length) erros.push('Nenhuma referencia instalavel encontrada no texto.');
  if (!['terceiro', 'equipe', 'oficial'].includes(e.origem)) erros.push('Informe a origem da skill.');
  return erros;
}
export function avaliar(entrada, hojeISO = '2026-12-27') {
  const erros = validarEntrada(entrada);
  if (erros.length) return { ok: false, erros };
  const referencias = extrairReferencias(entrada.skill);
  const semPin = referencias.filter((r) => !r.fixada);
  const sinais = referencias.map((r) => ({
    nivel: r.fixada ? 'atencao' : 'grave',
    titulo: `${r.tipo}: ${r.nome}${r.versao ? `@${r.versao}` : ' sem versao fixada'}`,
    detalhe: r.fixada
      ? 'Versao fixada, mas dono ainda exige conferencia no registro oficial antes de instalar.'
      : 'Sem pin: conferir dono no registro e fixar versao exata, ou bloquear a instalacao.',
    fonte: REGRAS.dibs.fonte, dataFonte: REGRAS.dibs.dataFonte,
  }));
  sinais.push({
    nivel: entrada.origem === 'terceiro' ? 'grave' : 'atencao',
    titulo: `Origem: ${entrada.origem}`,
    detalhe: 'Skill de terceiro com referencia sem dono e o vetor do Project Dibs: quem registrar o nome vira o fornecedor.',
    fonte: REGRAS.pin.fonte, dataFonte: REGRAS.pin.dataFonte,
  });
  return {
    ok: true, veredito: semPin.length ? 'bloquear-ate-conferir' : 'conferir-dono',
    rotulo: semPin.length ? `${semPin.length} referencia(s) sem pin: bloquear ate conferir` : 'Referencias fixadas: conferir o dono',
    tituloResumo: 'SKILL SEM DONO - relatorio de referencias',
    resumo: `${referencias.length} referencia(s) extraida(s), ${semPin.length} sem versao fixada. Nada foi executado.`,
    metricas: [
      { rotulo: 'Referencias', valor: String(referencias.length) },
      { rotulo: 'Sem versao fixada', valor: String(semPin.length) },
      { rotulo: 'Skills no estudo', valor: '5.183' },
      { rotulo: 'Nomes sem dono', valor: '2.692' },
    ],
    sinais,
    listaConferencia: [
      'Conferir dono de cada nome no registro oficial.',
      'Fixar versao exata e hash quando houver.',
      'Bloquear instalacao automatica de referencia nao conferida.',
      'Registrar a decisao e a data da conferencia.',
    ],
    textoPronto: `Skill conferida sem executar: ${referencias.length} referencia(s), ${semPin.length} sem pin. Bloquear ate conferir dono e fixar versao. Contexto Project Dibs: 5.183 skills, 2.692 nomes sem dono.`,
    roteiro: [
      'Extrair referencias do texto da skill.',
      'Conferir dono e versao no registro oficial.',
      'Fixar ou substituir referencia sem dono.',
      'So entao liberar o agente para instalar.',
    ],
    alertas: [
      'Analise estatica: nenhum comando da skill foi executado.',
      'Nome sem dono hoje pode ser registrado por atacante amanha.',
      'Estrela e texto bonito nao provam dono.',
    ],
  };
}

// validators.js - saneamento de tudo que entra de fora.
import { validarEntrada } from './regras.js';
import { OPCOES, CAMPOS_TEXTO } from './dados.js';
const MAX_TEXTO = 4000;
export function textoSeguro(valor, max = MAX_TEXTO) {
  if (typeof valor !== 'string') return '';
  return valor.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '').trim().slice(0, max);
}
export function normalizarEntrada(bruto) {
  if (!bruto || typeof bruto !== 'object' || Array.isArray(bruto)) return null;
  const entrada = {};
  for (const [campo, opcoes] of Object.entries(OPCOES)) {
    entrada[campo] = opcoes.includes(bruto[campo]) ? bruto[campo] : '';
  }
  for (const campo of CAMPOS_TEXTO) entrada[campo] = textoSeguro(bruto[campo]);
  return validarEntrada(entrada).length === 0 ? entrada : null;
}
export function lerParametros(busca) {
  const params = new URLSearchParams(typeof busca === 'string' ? busca : '');
  return { exemplo: params.get('exemplo') === '1' };
}

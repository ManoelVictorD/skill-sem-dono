// fuzz.mjs - fuzzing das funcoes puras, seed fixo.
import { avaliar } from '../src/lib/regras.js';
import { normalizarEntrada, textoSeguro } from '../src/lib/validators.js';
import { importarCasos } from '../src/lib/store.js';
import { OPCOES, CAMPOS_TEXTO, EXEMPLO } from '../src/lib/dados.js';

let seed = 20261231;
function aleatorio() { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }
const escolher = (lista) => lista[Math.floor(aleatorio() * lista.length)];
const lixo = ['', 'x', null, undefined, 42, {}, [], '<img onerror>', '2026-02-30', 'sim'];
for (let i = 0; i < 4000; i++) {
  const entrada = {};
  for (const [campo, opcoes] of Object.entries(OPCOES)) entrada[campo] = escolher([...opcoes, ...lixo]);
  for (const campo of CAMPOS_TEXTO) entrada[campo] = escolher([EXEMPLO[campo] ?? '', ...lixo, 'a'.repeat(500)]);
  const r = avaliar(entrada, escolher(['2026-12-27', '2026-12-31', '2027-06-01', 'lixo']));
  if (r.ok) {
    if (!r.rotulo || !r.sinais.length || !r.textoPronto) throw new Error('invariante: resultado incompleto');
    for (const s of r.sinais) if (!s.fonte || !s.dataFonte) throw new Error('invariante: sinal sem fonte');
  } else if (!r.erros.length) throw new Error('invariante: erro sem mensagem');
  normalizarEntrada(entrada);
  textoSeguro(escolher(lixo));
  importarCasos(escolher(['', 'lixo', '{}', '[]', null, JSON.stringify({ casos: [{ entrada }] })]));
}
console.log('Fuzz OK: 4000 iteracoes, invariantes mantidas.');

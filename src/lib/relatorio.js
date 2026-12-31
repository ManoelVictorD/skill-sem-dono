// relatorio.js - resumo em texto puro da conferencia.
import { FRESCOR, ROTULOS_OPCAO, AVISO } from './dados.js';
import { formatarData } from './regras.js';
const NIVEL = { grave: 'GRAVE', impeditivo: 'IMPEDITIVO', atencao: 'CONFERIR', ok: 'A FAVOR' };
export function montarRelatorio(entrada, resultado) {
  if (!resultado?.ok) return '';
  const linhas = [resultado.tituloResumo, `Veredito: ${resultado.rotulo}`, ''];
  for (const [campo, rotulos] of Object.entries(ROTULOS_OPCAO)) {
    if (entrada[campo] && rotulos[entrada[campo]]) linhas.push(`${campo}: ${rotulos[entrada[campo]]}`);
  }
  for (const m of resultado.metricas) linhas.push(`${m.rotulo}: ${m.valor}`);
  linhas.push('', 'Item por item:');
  for (const s of resultado.sinais) {
    linhas.push(`- [${NIVEL[s.nivel] || s.nivel}] ${s.titulo}: ${s.detalhe} [Fonte: ${s.fonte}; conferido em ${formatarData(s.dataFonte)}]`);
  }
  linhas.push('', 'Lista de conferencia:');
  for (const item of resultado.listaConferencia) linhas.push(`- ${item}`);
  linhas.push('', 'Texto pronto:', resultado.textoPronto, '', 'Roteiro:');
  resultado.roteiro.forEach((passo, i) => linhas.push(`${i + 1}. ${passo}`));
  linhas.push('', 'Alertas:', ...resultado.alertas.map((a) => `- ${a}`), '',
    `${AVISO} Regras conferidas em ${formatarData(FRESCOR.atualizadoEm)}.`);
  return linhas.join('\n');
}

// main.js - fiacao da interface. Tudo local, sem rede com dado do usuario.
import { avaliar } from './lib/regras.js';
import { lerParametros, textoSeguro } from './lib/validators.js';
import { lerCasos, salvarCaso, apagarCaso, exportarCasos, importarCasos } from './lib/store.js';
import { montarRelatorio } from './lib/relatorio.js';
import { montarResultado, montarVazio, montarErro, montarSalvos } from './ui.js';
import { atualizarSelo, pedirPersistencia, registrarSyncPeriodico, estimativaDeUso } from './lib/pwa.js';
import { EXEMPLO } from './lib/dados.js';

const $ = (id) => document.getElementById(id);
const params = lerParametros(window.location.search);
function toast(mensagem) {
  const caixa = $('toast'); caixa.textContent = mensagem; caixa.classList.add('visivel');
  window.setTimeout(() => caixa.classList.remove('visivel'), 3200);
}
function lerFormulario() {
  const entrada = {};
  for (const bruto of document.querySelectorAll('[data-campo]')) {
    const campo = /** @type {HTMLInputElement} */ (bruto);
    const nome = campo.getAttribute('data-campo');
    if (campo.type === 'radio') { if (campo.checked) entrada[nome] = campo.value; }
    else if (campo.type === 'checkbox') entrada[nome] = campo.checked;
    else entrada[nome] = textoSeguro(campo.value, 4000);
  }
  return entrada;
}
function preencherFormulario(entrada) {
  for (const bruto of document.querySelectorAll('[data-campo]')) {
    const campo = /** @type {HTMLInputElement} */ (bruto);
    const nome = campo.getAttribute('data-campo');
    if (campo.type === 'radio') campo.checked = entrada[nome] === campo.value;
    else if (campo.type === 'checkbox') campo.checked = entrada[nome] === true;
    else campo.value = entrada[nome] ?? '';
  }
}
function consultar(entrada) {
  const destino = $('resultado');
  const resultado = avaliar(entrada, new Date().toISOString().slice(0, 10));
  destino.replaceChildren();
  if (!resultado.ok) { destino.append(montarErro(document, resultado.erros)); return; }
  destino.append(montarResultado(document, entrada, resultado, {
    onSalvar: () => {
      const r = salvarCaso(window.localStorage, {
        id: `caso-${Date.now()}`, rotulo: resultado.rotulo,
        salvoEm: new Date().toISOString(), entrada,
      });
      if (r.ok) {
        renderizarSalvos(); toast('Conferencia salva neste aparelho.');
        pedirPersistencia(navigator.storage).then((estado) => {
          if (estado === 'negada') toast('Salvo. Exporte para guardar se o navegador apagar dados locais.');
        });
      } else mostrarErroSalvos(r.erro);
    },
    onCopiar: async () => {
      try { await navigator.clipboard.writeText(montarRelatorio(entrada, resultado)); toast('Resumo copiado.'); }
      catch { toast('Nao consegui copiar automaticamente. Use Imprimir ou PDF.'); }
    },
    onCopiarTexto: async () => {
      try { await navigator.clipboard.writeText(resultado.textoPronto); toast('Texto pronto copiado.'); }
      catch { toast('Selecione o texto e copie.'); }
    },
    onImprimir: () => window.print(),
  }));
}
function mostrarErroSalvos(mensagem) {
  const caixa = $('erro-salvos'); caixa.textContent = mensagem; caixa.hidden = !mensagem;
}
function renderizarSalvos() {
  const casos = lerCasos(window.localStorage);
  atualizarSelo(navigator, casos.length);
  estimativaDeUso(navigator.storage).catch(() => {});
  $('lista-salvos').replaceChildren(montarSalvos(document, casos, {
    onAbrir: (caso) => { preencherFormulario(caso.entrada); consultar(caso.entrada); },
    onApagar: (caso) => {
      const r = apagarCaso(window.localStorage, caso.id);
      if (r.ok) { renderizarSalvos(); toast('Conferencia apagada.'); } else mostrarErroSalvos(r.erro);
    },
  }));
}
function iniciar() {
  $('resultado').replaceChildren(montarVazio(document));
  renderizarSalvos();
  $('form-conferencia').addEventListener('submit', (e) => { e.preventDefault(); consultar(lerFormulario()); });
  $('botao-exemplo').addEventListener('click', () => { preencherFormulario(EXEMPLO); consultar(EXEMPLO); });
  $('exportar').addEventListener('click', () => {
    const blob = new Blob([exportarCasos(lerCasos(window.localStorage))], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url; link.download = 'conferencias.json'; link.click();
    URL.revokeObjectURL(url);
  });
  $('importar').addEventListener('change', async (e) => {
    const alvo = /** @type {HTMLInputElement} */ (e.target);
    const arquivo = alvo.files && alvo.files[0];
    if (!arquivo) return;
    const r = importarCasos(await arquivo.text());
    if (!r.ok) { mostrarErroSalvos(r.erro); return; }
    for (const caso of r.casos) salvarCaso(window.localStorage, caso);
    renderizarSalvos(); toast('Conferencias importadas.');
  });
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').then((reg) => registrarSyncPeriodico(reg, navigator.permissions)).catch(() => {});
  }
  if (params.exemplo) { preencherFormulario(EXEMPLO); consultar(EXEMPLO); }
}
iniciar();

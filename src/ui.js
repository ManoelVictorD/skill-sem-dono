// ui.js - renderizacao do resultado sem innerHTML com dado externo.
function el(doc, tag, classe, texto) {
  const n = doc.createElement(tag);
  if (classe) n.className = classe;
  if (texto != null) n.textContent = texto;
  return n;
}
export function montarCarregando(doc, mensagem = 'Carregando') {
  const d = el(doc, 'div', 'estado estado-carregando', mensagem);
  d.setAttribute('role', 'status'); d.setAttribute('aria-busy', 'true');
  return d;
}
export function montarVazio(doc) {
  const d = el(doc, 'div', 'estado estado-vazio');
  d.append(el(doc, 'h3', '', 'Nenhuma conferencia ainda'),
    el(doc, 'p', '', 'Preencha o formulario ou use o exemplo para ver o veredito item por item, com fonte e data.'));
  return d;
}
export function montarErro(doc, mensagens) {
  const d = el(doc, 'div', 'estado estado-erro');
  d.setAttribute('role', 'alert');
  d.append(el(doc, 'h3', '', 'Falta conferir o formulario'));
  const ul = el(doc, 'ul');
  for (const m of mensagens) ul.append(el(doc, 'li', '', m));
  d.append(ul);
  return d;
}
export function montarResultado(doc, entrada, resultado, callbacks = {}) {
  const raiz = el(doc, 'article', `veredito-cartao veredito-${resultado.veredito}`);
  raiz.append(el(doc, 'p', 'veredito-kicker', 'Veredito da conferencia'));
  raiz.append(el(doc, 'h3', 'veredito-titulo', resultado.rotulo));
  raiz.append(el(doc, 'p', 'veredito-resumo', resultado.resumo));
  const grade = el(doc, 'div', 'metricas');
  for (const m of resultado.metricas) {
    const c = el(doc, 'div', 'metrica');
    c.append(el(doc, 'span', 'metrica-valor', m.valor), el(doc, 'span', 'metrica-rotulo', m.rotulo));
    grade.append(c);
  }
  raiz.append(grade);
  const lista = el(doc, 'ol', 'sinais');
  for (const s of resultado.sinais) {
    const li = el(doc, 'li', `sinal sinal-${s.nivel}`);
    li.append(el(doc, 'h4', '', s.titulo), el(doc, 'p', '', s.detalhe),
      el(doc, 'p', 'sinal-fonte', `Fonte: ${s.fonte} (${s.dataFonte})`));
    lista.append(li);
  }
  raiz.append(el(doc, 'h4', 'bloco-titulo', 'Item por item'), lista);
  const conf = el(doc, 'ul', 'conferencia');
  for (const item of resultado.listaConferencia) conf.append(el(doc, 'li', '', item));
  raiz.append(el(doc, 'h4', 'bloco-titulo', 'Lista de conferencia'), conf);
  raiz.append(el(doc, 'h4', 'bloco-titulo', 'Texto pronto'));
  const pre = el(doc, 'pre', 'texto-pronto', resultado.textoPronto);
  raiz.append(pre);
  const rot = el(doc, 'ol', 'roteiro');
  for (const p of resultado.roteiro) rot.append(el(doc, 'li', '', p));
  raiz.append(el(doc, 'h4', 'bloco-titulo', 'Roteiro'), rot);
  const alertas = el(doc, 'ul', 'alertas');
  for (const a of resultado.alertas) alertas.append(el(doc, 'li', '', a));
  raiz.append(el(doc, 'h4', 'bloco-titulo', 'Alertas'), alertas);
  const acoes = el(doc, 'div', 'acoes-resultado');
  const botoes = [['Salvar neste aparelho', callbacks.onSalvar], ['Copiar resumo', callbacks.onCopiar],
    ['Copiar texto pronto', callbacks.onCopiarTexto], ['Imprimir ou PDF', callbacks.onImprimir]];
  for (const [rotulo, fn] of botoes) {
    if (!fn) continue;
    const b = el(doc, 'button', 'botao-secundario', rotulo);
    b.type = 'button'; b.addEventListener('click', fn); acoes.append(b);
  }
  raiz.append(acoes);
  return raiz;
}
export function montarSalvos(doc, casos, callbacks = {}) {
  const d = el(doc, 'div', 'salvos');
  if (!casos.length) { d.append(el(doc, 'p', '', 'Nada salvo ainda neste aparelho.')); return d; }
  const ul = el(doc, 'ul', 'lista-salvos');
  for (const caso of casos) {
    const li = el(doc, 'li', 'salvo');
    li.append(el(doc, 'span', '', caso.rotulo));
    const abrir = el(doc, 'button', 'botao-secundario', 'Abrir'); abrir.type = 'button';
    abrir.addEventListener('click', () => callbacks.onAbrir && callbacks.onAbrir(caso));
    const apagar = el(doc, 'button', 'botao-secundario', 'Apagar'); apagar.type = 'button';
    apagar.addEventListener('click', () => callbacks.onApagar && callbacks.onApagar(caso));
    li.append(abrir, apagar); ul.append(li);
  }
  d.append(ul);
  return d;
}

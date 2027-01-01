# Operacao do Skill Sem Dono, demo web e janela desktop

Este guia cobre as duas caras do mesmo nucleo: a demo publicada no
GitHub Pages e a janela Electron que le a skill no computador da
pessoa. Nenhuma das duas executa comando da skill, instala pacote ou
consulta registro em tempo real. O incidente que importa e relatorio
que libera referencia sem dono, ou janela desktop pedindo permissao
que nunca deveria pedir.

## Subida de padrao novo de referencia

1. Padrao novo de extracao entra em `src/lib/regras.js` com teste do
   tipo novo. Fonte e numeros do caso moram em `src/lib/dados.js`,
   com data e validade.
2. Rode `npm test`, `npm run check:frescor` e `npm run fuzz`. Confira
   o exemplo: 5 referencias extraidas, 4 sem pin, veredito de bloquear
   ate conferir. Exemplo mudando sem padrao novo e sinal de regressao.
3. Mexeu em `electron/main.ts` ou `electron/permissoes.ts`, rode a
   suite inteira: o teste de permissoes reprova handler ausente e
   permissao concedida.
4. O merge na branch principal publica a demo pelo workflow
   `pages.yml`. Abra a pagina, cole o exemplo e confirme o bloqueio.

## Saude do extrator e da janela

Saude e extrair tudo que e instalavel sem inventar referencia, e a
janela continuar fechada: sem nodeIntegration, com contextIsolation
e sandbox, navegacao externa negada e toda permissao do renderer
negada por padrao. O uptime vigia a demo e o frescor vigia a validade
ate 2027-06-15. Se referencia com pin passar a bloquear ou referencia
sem pin passar a liberar, e incidente grave com a pagina no ar.

## Diagnostico quando o relatorio erra

- Referencia nao extraida: pegue a linha exata da skill e teste em
  `extrairReferencias`. Padrao novo so entra com caso real e teste,
  nunca afrouxando a expressao ate casar com texto comum.
- Referencia duplicada no relatorio: a deduplicacao e por tipo e
  nome. Duplicata indica padrao novo sem chave, nao defeito da tela.
- Janela desktop pedindo camera, microfone ou localizacao: nao e
  comportamento esperado em nenhuma versao. Confira
  `electron/permissoes.ts` e o handler registrado no processo
  principal; permissao concedida e defeito de seguranca.
- Demo antiga no navegador: service worker com casca velha. Publicar
  de novo troca o hash, sem pedir limpeza de cache a quem audita.

## Rollback sem liberar instalacao errada

Rollback e republicar a versao anterior pelo fluxo de
`docs/ROLLBACK.md`. O texto colado e o relatorio salvo ficam no
aparelho e nao sao tocados. Se um padrao novo liberar o que devia
bloquear, volte primeiro e corrija depois em versao nova; nunca
reescreva tag publicada nem apague o bloqueio para o CI ficar verde.

## Escalacao quando nome sem dono vira ataque

O mantenedor e o dono do repositorio. Nome sem dono registrado por
terceiro, ou campanha nova de skill maliciosa, escala por issue de
alerta com a fonte anexada e frescor reconferido. Suspeita de copia
do produto pedindo instalacao segue o canal privado de
`SECURITY.md`. A orientacao para quem usa continua a mesma: conferir
o dono no registro oficial e fixar versao exata antes de liberar o
agente para instalar qualquer coisa.

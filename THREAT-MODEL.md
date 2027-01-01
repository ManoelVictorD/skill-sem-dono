# Modelo de ameacas - Skill Sem Dono

## Superficie

Aplicacao estatica local (PWA) publicada no GitHub Pages. Nenhum dado do usuario sai do aparelho, nenhum servidor recebe formulario, nenhuma credencial e pedida. Texto de skill e tratado como dado hostil: sem execucao, sem innerHTML, tetos de tamanho.

## Ameacas consideradas

| Ameaca | Prevencao | Deteccao | Teste |
|---|---|---|---|
| XSS por texto colado ou importado | Renderizacao so com textContent, sem innerHTML com dado externo, CSP restritiva | Semgrep e CodeQL no CI | Testes de UI com marcacao hostil |
| Importacao malformada ou gigante | Tetos de tamanho, validacao de forma e de opcoes fechadas | Fuzz com seed fixo | Fuzz e testes de importacao |
| Link forjado mudando veredito | URL aceita so exemplo=1, nenhuma regra vem da URL | Teste estatico | Testes de parametros |
| Framing e clickjacking | Frame-buster em JS, registrado aqui porque Pages nao permite header | Gate visual | Teste estatico |
| Regra vencida exibida como atual | Frescor com validade e gate que falha ao vencer | Workflow diario de frescor | Teste de frescor |
| Vazamento por armazenamento local | So a conferencia salva pela pessoa, exportacao explicita | Revisao de codigo | Testes de store |
| Dependencia comprometida | Lockfile, auditoria, Dependabot, SBOM, actions pinadas por SHA | CI de seguranca | Workflows do repositorio |
| Copia nao autorizada do repositorio | Canary token A49 plantado, nunca acessado pela equipe | Alerta do canario | Workflow canary-trava |

- **Canary token (A49) plantado em 31/12/2026:** URL - https://g5vioff1xbcnemziua9x4a5dq.canarytokens.com/

## Fora de escopo declarado

Analise estatica local do texto colado: nao executa skill, nao instala pacote e nao consulta registro em tempo real nesta demo. Nome marcado como conferir exige verificacao no registro oficial antes de instalar.

## Cobertura por catalogo de ameacas (A57 a A64) e matriz A65

- **A57 catalogo de ameacas:** a superficie e o texto de skill colado e a janela desktop que o le. Referencia sem dono, comando hostil no texto e permissao do renderer liberada sao as ameacas centrais. Servidor e conta nao existem.
- **A58 ASVS:** nivel 1 para pagina estatica e desktop local sem autenticacao. Extracao estatica em `src/lib/regras.js`, saida por textContent e CSP restritiva cobrem o aplicavel.
- **A59 LLM, agente e MCP:** o produto audita skill de agente sem ser agente. Nenhum modelo executa a skill, nenhum servidor MCP e exposto e a decisao de instalar continua humana.
- **A60 KEV contra inventario:** inventario e o lockfile npm com SBOM no CI, cruzado por Dependabot, Trivy e auditoria npm. Pacote citado na skill nunca entra no inventario porque nada e instalado.
- **A61 SLSA e proveniencia:** sem binario publico assinado nesta entrega. A demo sai do commit pelo Pages e o desktop roda do codigo-fonte, com SBOM como artefato do CI.
- **A62 nuvem, Kubernetes e IoT:** nao aplicavel. Desktop Electron e PWA sao as superficies reais; cluster e aparelho fisico nao integram o produto.
- **A63 fator humano:** o risco humano e instalar pela estrela e pelo texto bonito. O relatorio bloqueia referencia sem pin e manda conferir o dono no registro oficial antes de liberar o agente.
- **A64 deteccao e resposta exercitada:** canario A49 com trava, uptime da demo e `docs/INCIDENT-RESPONSE.md`. O cenario exercitado e nome sem dono registrado por atacante, com frescor valido ate 2027-06-15.
- **A65 matriz de testes por camada:** `docs/MATRIZ-TESTES.md` lista cada camada com ferramenta e comando, incluindo permissao do Electron negada por padrao, e nao aplicavel nomeado onde nao ha superficie.

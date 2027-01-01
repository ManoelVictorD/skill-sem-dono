# Especialistas do Skill Sem Dono

Vereditos de 2026-12-31, amarrados a arvore desta correcao e ao HEAD
que o CI conferir. Cada linha traz referencia, decisao e evidencia
especifica deste produto. Departamento sem superficie entra como nao
aplicavel nomeado, nunca pulado.

| ID | Departamento | Veredito | Referencia, decisao e evidencia |
|---|---|---|---|
| ESP-01 | Produto e requisitos | PASSA | Dor do Project Dibs: 5183 skills apontando para 2692 nomes sem dono, com relatorio que bloqueia referencia sem pin antes de instalar |
| ESP-02 | Arquitetura de software | PASSA | Nucleo puro em `src/lib/regras.js`, dados com fonte em `src/lib/dados.js`, demo web e Electron sobre o mesmo nucleo |
| ESP-03 | UX, UI e design system | PASSA | Etiqueta de pacote pardo com carimbo de dono desconhecido, tokens em `src/styles.css`, estados completos e alvo de 44px |
| ESP-04 | Front-end | PASSA | Lint real em 35 arquivos verde, zero innerHTML executavel, renderizacao por textContent e console silencioso |
| ESP-05 | Back-end e API | N/A | Sem servidor, API ou banco: superficie inexistente. Extracao estatica local cobre o aplicavel |
| ESP-06 | Dados e BI | PASSA | Fonte Bloom Security Project Dibs de 2026-12-15 com 5183 e 2692, frescor ate 2027-06-15 com gate que falha ao vencer |
| ESP-07 | Mobile | PASSA | Demo PWA responsiva com baselines desktop, tablet e mobile no gate visual |
| ESP-08 | Desktop | PASSA | Electron seguro em `electron/main.ts`: sem nodeIntegration, contextIsolation e sandbox ligados, navegacao externa bloqueada e `setPermissionRequestHandler` negando por padrao via `electron/permissoes.ts`, provado em `tests/permissoes-electron.test.js` |
| ESP-09 | IoT e embarcado | N/A | Sem firmware nem hardware: superficie inexistente |
| ESP-10 | Cloud, DevOps e SRE | PASSA | GitHub Pages para a demo com custo zero, CI completo, uptime e runbook proprio em `docs/RUNBOOK.md` |
| ESP-11 | Seguranca ofensiva | PASSA | Skill hostil com comando, dominio e imagem sem pin atacada em fuzz de 4000 iteracoes e testes antecipatorios, sem executar nada do texto |
| ESP-12 | Seguranca defensiva e AppSec | PASSA | CSP restritiva, permissao do renderer negada por padrao, actions pinadas por SHA, canario A49 com trava e catalogo A57 a A64 |
| ESP-13 | Privacidade, LGPD e governanca de IA Aplicada | PASSA | Texto da skill fica no aparelho, nada e instalado nem consultado em registro em tempo real e a decisao de instalar e humana |
| ESP-14 | QA e testes em todas as camadas | PASSA | Vitest com coverage threshold 89/74/79/83, Stryker com break, fuzz, visual, axe, antecipatorios metamorficos e combinatoriais e teste de permissoes do Electron |
| ESP-15 | Performance | PASSA | Budget em `scripts/performance-budget.mjs`, CSS de 7629 bytes e gate visual medindo carregamento |
| ESP-16 | Acessibilidade | PASSA | Axe sem critical ou serious, foco visivel, `aria-busy` no carregando e cores forcadas com borda dupla para grave |
| ESP-17 | Codigo limpo e higiene | PASSA | Lint real verde em 35 arquivos, knip no CI e nenhum arquivo de UI acima de 800 linhas |
| ESP-18 | Documentacao e DX | PASSA | README, DESIGN, arquitetura, matriz A65, runbook, auditoria especializada e arsenal atualizado na mesma passada |
| ESP-19 | Release e supply chain | PASSA | Lockfile npm, SBOM, Dependabot com cooldown, actions pinadas por SHA e secret scanning com push protection |
| ESP-20 | Observabilidade e incidente | PASSA | Uptime da demo, canario A49, plano em `docs/INCIDENT-RESPONSE.md` e runbook com subida, saude, diagnostico, rollback e escalacao |
| ESP-21 | Dados, ML e IA Aplicada | N/A | Sem modelo, ML ou IA propria: superficie inexistente. O produto audita skill de agente com regra deterministica, sem ser agente |

## Arsenal aplicado (referencia, decisao, evidencia)

Arsenal de 851 referencias, incluindo a varredura de 31/12/2026 e a
fila A108. Referencia pertinente sem aplicacao reprova.

| Referencia estudada | Decisao sustentada | Evidencia no produto |
|---|---|---|
| tauri-apps/tauri (arsenal, desktop) | desktop leve com frontend web e superficie minima, aplicado via Electron seguro | `electron/main.ts` com sandbox, contextIsolation e sem nodeIntegration |
| ActivityWatch/activitywatch (A108, 31/12) | dado local primeiro, nada sai da maquina | analise estatica local em `src/lib/regras.js`, sem rede |
| imputnet/helium (A108, 31/12) | navegacao externa e permissao bloqueadas por padrao | `setWindowOpenHandler` e `setPermissionRequestHandler` negando em `electron/main.ts` |

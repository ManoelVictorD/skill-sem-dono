# Especialistas - Skill Sem Dono

| Area | Veredito | Evidencia |
|---|---|---|
| Produto e requisitos | PASSA | docs/PRODUTO.md |
| Arquitetura | PASSA | docs/architecture.md |
| UX e design | PASSA | docs/DESIGN.md |
| Seguranca e privacidade | PASSA | THREAT-MODEL.md, PRIVACY.md |
| Testes e qualidade | PASSA | docs/MATRIZ-TESTES.md |
| Dados | PASSA | Fonte, data e frescor por regra |
| Operacao | PASSA | docs/RUNBOOK.md, docs/SLO.md |

## Arsenal aplicado (referencia, decisao, evidencia)

Arsenal de 851 referencias, incluindo a varredura de 31/12/2026 e a fila A108. Referencia pertinente sem aplicacao reprova.

| Referencia estudada | Decisao sustentada | Evidencia no produto |
|---|---|---|
| tauri-apps/tauri (arsenal, desktop) | desktop leve com frontend web e superficie minima, aplicado via Electron seguro do modelo | electron/main.ts com sandbox, contextIsolation e sem nodeIntegration |
| ActivityWatch/activitywatch (A108, 31/12) | dado local primeiro, nada sai da maquina | analise estatica local em src/lib/regras.js, sem rede |
| imputnet/helium (A108, 31/12) | navegacao externa bloqueada por padrao | setWindowOpenHandler em electron/main.ts |

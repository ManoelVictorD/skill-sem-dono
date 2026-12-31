# Matriz de testes - Skill Sem Dono

| Camada | Evidencia |
|---|---|
| Unidade e regras | tests/regras.test.js |
| Componente e estados de UI | tests/ui.test.js |
| Estatico, frescor e canario | tests/static.test.js |
| Fuzz das funcoes puras | scripts/fuzz.mjs, seed fixo |
| Mutacao | Stryker sobre o nucleo, workflow semanal |
| Visual, axe, console, performance | Gate visual do CI em tres tamanhos e matriz de larguras |
| Seguranca | CodeQL, Semgrep, Gitleaks, Trivy, SBOM, ZAP baseline |
| Firmware e HIL | Nao aplicavel: sem superficie de hardware neste produto |
| Carga | Nucleo puro local, sem servidor; orcamento de performance no gate |

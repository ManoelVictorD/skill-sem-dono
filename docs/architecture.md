# Arquitetura - Skill Sem Dono

| Camada | Responsabilidade | Arquivos |
|---|---|---|
| Dados e fontes | Fatos com fonte, data e validade | src/lib/dados.js |
| Regras | Veredito puro e testavel | src/lib/regras.js |
| Validacao | Saneamento de entrada e importacao | src/lib/validators.js, src/lib/store.js |
| Interface | Formulario, resultado, estados | index.html, src/main.js, src/ui.js |
| Relatorio | Resumo em texto puro | src/lib/relatorio.js |

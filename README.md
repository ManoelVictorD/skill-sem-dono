# Skill Sem Dono

Desktop local que le skills de agente, extrai cada referencia instalavel, aponta nome sem dono ou sem versao fixada e gera o relatorio com a correcao sugerida, sem executar nada da skill. Electron e demo web do mesmo nucleo.

**Demo:** https://manoelvictord.github.io/skill-sem-dono/
**Repositorio:** https://github.com/ManoelVictorD/skill-sem-dono

## A dor

Bloom Security, Project Dibs, 15/12/2026: 5.183 skills de agente publicadas apontam para 2.692 nomes de pacote, repositorio, imagem ou dominio que ninguem registrou. Quem registrar o nome passa a ser instalado por todo agente que seguir a skill.

## O que a ferramenta faz

Cole ou importe o texto da skill: o desktop extrai referencias instalaveis (pacote, imagem, repositorio e dominio), classifica dono e versao fixada, bloqueia referencia sem dono ou sem pin e gera relatorio com correcao sugerida. Nada da skill e executado.

## Numeros do caso, com recorte

- **5.183**: skills com referencia sem dono
- **2.692**: nomes registráveis por atacante
- **15/12/2026**: Project Dibs, Bloom Security

Numero que a fonte nao publica aparece como nao publicado, nunca como zero inventado.

## Como usar

Abra a demo, responda o formulario e leia o veredito item por item, com fonte e data em cada item. Tudo roda no aparelho: sem cadastro, sem senha, sem coleta e sem envio de dado para servidor. Da para salvar a conferencia neste aparelho, exportar e importar em JSON, copiar o resumo e o texto pronto e imprimir.

## Rodar localmente

```bash
npm ci
npm run dev
npm test
npm run build
```

## Fontes e datas

- Bloom Security, Project Dibs, 15/12/2026: 5.183 skills de agente publicadas apontam para 2.692 nomes de pacote, repositorio, imagem ou dominio que ninguem registrou (conferido em 2026-12-15).
- Referencia instalavel sem versao fixada puxa a versao mais nova na inicializacao, risco registrado em dezembro de 2026 no caso de servidor MCP malicioso (conferido em 2026-12-10).

Frescor: dados conferidos em 2026-12-31, validos ate 2027-06-15. O gate de frescor falha ao vencer, para a fonte ser reconferida antes de seguir no ar como atual.

## Limites honestos

Analise estatica local do texto colado: nao executa skill, nao instala pacote e nao consulta registro em tempo real nesta demo. Nome marcado como conferir exige verificacao no registro oficial antes de instalar.

## Seguranca

- Sem innerHTML com dado externo, sem eval, CSP restritiva e frame-buster.
- Entrada saneada, importacao com tetos e validacao, armazenamento local validado.
- **Canary token (A49) plantado em 31/12/2026:** URL - https://g5vioff1xbcnemziua9x4a5dq.canarytokens.com/
- Detalhes em [THREAT-MODEL.md](THREAT-MODEL.md) e [SECURITY.md](SECURITY.md).

## Licenca

MIT. Veja [LICENSE](LICENSE).

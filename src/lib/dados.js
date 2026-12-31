// dados.js - fatos, fontes e validade de Skill Sem Dono.
// Cada regra carrega fonte e data. validoAte e a marca de frescor: o
// teste de frescor falha quando a data passa. Numero que a fonte nao
// publica nao e inventado.
export const FRESCOR = { atualizadoEm: '2026-12-31', validoAte: "2027-06-15" };
export const REGRAS = {
  "dibs": { fonte: "Bloom Security, Project Dibs, 15/12/2026: 5.183 skills de agente publicadas apontam para 2.692 nomes de pacote, repositorio, imagem ou dominio que ninguem registrou", dataFonte: "2026-12-15" },
  "pin": { fonte: "Referencia instalavel sem versao fixada puxa a versao mais nova na inicializacao, risco registrado em dezembro de 2026 no caso de servidor MCP malicioso", dataFonte: "2026-12-10" }
};
export const OPCOES = {
  "origem": [
    "terceiro",
    "equipe",
    "oficial"
  ]
};
export const ROTULOS_OPCAO = {
  "origem": {
    "terceiro": "Terceiro desconhecido",
    "equipe": "Equipe interna",
    "oficial": "Fonte oficial verificada"
  }
};
export const CAMPOS_TEXTO = ["skill"];
export const EXEMPLO = {
  "skill": "npm install ferramenta-conhecida@2.0.1\npip install pacote-sem-pin\nnpx servidor-mcp-exemplo\n docker pull imagem-sem-dono\nhttps://dominio-exemplo-sem-dono.com/install.sh",
  "origem": "terceiro"
};
export const AVISO = "Analise estatica local do texto colado: nao executa skill, nao instala pacote e nao consulta registro em tempo real nesta demo. Nome marcado como conferir exige verificacao no registro oficial antes de instalar.";

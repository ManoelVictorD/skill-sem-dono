// main.ts - janela desktop segura do Skill Sem Dono.
// Sem nodeIntegration, contextIsolation ligado, sandbox ligado e
// navegacao externa bloqueada: a skill analisada nunca executa.
import { app, BrowserWindow, session, shell } from 'electron';
import { join } from 'node:path';
import { decidirPermissao } from './permissoes';

function criarJanela(): void {
  const janela = new BrowserWindow({
    width: 1200,
    height: 860,
    webPreferences: {
      preload: join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
    },
  });
  janela.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://github.com/ManoelVictorD/skill-sem-dono')) {
      void shell.openExternal(url);
    }
    return { action: 'deny' };
  });
  void janela.loadFile(join(__dirname, '..', 'dist', 'index.html'));
}

void app.whenReady().then(() => {
  // Negar por padrao (ESP-08): nenhuma permissao do renderer e
  // concedida, nem as nomeadas em permissoes.ts nem qualquer outra
  // que uma versao futura do Electron venha a pedir.
  session.defaultSession.setPermissionRequestHandler(
    (_webContents, permissao, callback) => {
      callback(decidirPermissao(permissao));
    },
  );
  session.defaultSession.setPermissionCheckHandler(
    (_webContents, permissao) => decidirPermissao(permissao),
  );
  criarJanela();
});
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

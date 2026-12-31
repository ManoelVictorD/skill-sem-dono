// main.ts - janela desktop segura do Skill Sem Dono.
// Sem nodeIntegration, contextIsolation ligado, sandbox ligado e
// navegacao externa bloqueada: a skill analisada nunca executa.
import { app, BrowserWindow, shell } from 'electron';
import { join } from 'node:path';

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

void app.whenReady().then(criarJanela);
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

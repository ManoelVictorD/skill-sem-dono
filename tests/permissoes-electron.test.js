import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { decidirPermissao, PERMISSOES_NEGADAS } from '../electron/permissoes.ts';

describe('permissoes do Electron negadas por padrao (ESP-08)', () => {
  it('toda permissao nomeada e negada', () => {
    for (const permissao of PERMISSOES_NEGADAS) {
      expect(decidirPermissao(permissao), permissao).toBe(false);
    }
  });

  it('permissao desconhecida ou futura tambem e negada', () => {
    expect(decidirPermissao('permissao-que-nao-existe')).toBe(false);
    expect(decidirPermissao('')).toBe(false);
  });

  it('processo principal registra o handler negando por padrao', () => {
    const main = readFileSync(new URL('../electron/main.ts', import.meta.url), 'utf8');
    expect(main).toContain('setPermissionRequestHandler');
    expect(main).toContain('setPermissionCheckHandler');
    expect(main).toContain('callback(decidirPermissao(permissao))');
    expect(main).toContain('nodeIntegration: false');
    expect(main).toContain('contextIsolation: true');
    expect(main).toContain('sandbox: true');
  });
});

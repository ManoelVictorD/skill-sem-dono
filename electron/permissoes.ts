// permissoes.ts - politica de permissoes do renderer do Skill Sem Dono.
// A skill analisada nunca executa e a janela nao precisa de camera,
// microfone, geolocalizacao, notificacao nem qualquer permissao do
// sistema: toda solicitacao e negada por padrao, sem excecao nomeada.
export function decidirPermissao(_permissao: string): boolean {
  return false;
}

export const PERMISSOES_NEGADAS = [
  'media',
  'geolocation',
  'notifications',
  'midi',
  'pointerLock',
  'fullscreen',
  'openExternal',
  'clipboard-read',
  'clipboard-sanitized-write',
] as const;

// preload.ts - ponte minima, sem expor Node ao renderer.
import { contextBridge } from 'electron';

contextBridge.exposeInMainWorld('skillSemDono', { desktop: true });

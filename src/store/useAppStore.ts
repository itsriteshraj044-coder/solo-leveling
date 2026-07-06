import { create } from 'zustand';

interface AppState {
  /** first-load cinematic loader */
  loaded: boolean;
  loadProgress: number;
  setLoaded: (v: boolean) => void;
  setLoadProgress: (v: number) => void;

  /** mobile navigation drawer */
  menuOpen: boolean;
  toggleMenu: () => void;
  closeMenu: () => void;

  /** honor prefers-reduced-motion + low-power toggle */
  reducedMotion: boolean;
  setReducedMotion: (v: boolean) => void;

  /** custom cursor hover state */
  cursorVariant: 'default' | 'hover' | 'view' | 'hidden';
  setCursorVariant: (v: AppState['cursorVariant']) => void;

  /** allow users on weak GPUs to drop the heavy WebGL scene */
  webglEnabled: boolean;
  setWebglEnabled: (v: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  loaded: false,
  loadProgress: 0,
  setLoaded: (v) => set({ loaded: v }),
  setLoadProgress: (v) => set({ loadProgress: v }),

  menuOpen: false,
  toggleMenu: () => set((s) => ({ menuOpen: !s.menuOpen })),
  closeMenu: () => set({ menuOpen: false }),

  reducedMotion: false,
  setReducedMotion: (v) => set({ reducedMotion: v }),

  cursorVariant: 'default',
  setCursorVariant: (v) => set({ cursorVariant: v }),

  webglEnabled: true,
  setWebglEnabled: (v) => set({ webglEnabled: v }),
}));

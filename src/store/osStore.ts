import { create } from "zustand";
import { AppName, AppWindow, OSPhase, APP_DEFINITIONS } from "@/types";

let windowCounter = 0;
let zIndexCounter = 100;

interface OSStore {
  phase: OSPhase;
  windows: AppWindow[];
  activeWindowId: string | null;

  setPhase: (phase: OSPhase) => void;
  openApp: (app: AppName) => void;
  closeWindow: (id: string) => void;
  minimizeWindow: (id: string) => void;
  maximizeWindow: (id: string) => void;
  focusWindow: (id: string) => void;
  updateWindowPosition: (id: string, position: { x: number; y: number }) => void;
  updateWindowSize: (id: string, size: { width: number; height: number }) => void;
}

export const useOSStore = create<OSStore>((set, get) => ({
  phase: "boot",
  windows: [],
  activeWindowId: null,

  setPhase: (phase) => set({ phase }),

  openApp: (app) => {
    const existing = get().windows.find((w) => w.app === app && !w.isMinimized);
    if (existing) {
      set((state) => ({
        activeWindowId: existing.id,
        windows: state.windows.map((w) =>
          w.id === existing.id ? { ...w, zIndex: ++zIndexCounter } : w
        ),
      }));
      return;
    }

    const def = APP_DEFINITIONS.find((d) => d.id === app)!;
    const id = `window-${++windowCounter}`;
    const iw = window?.innerWidth ?? 1200;
    const ih = window?.innerHeight ?? 800;
    const offset = (windowCounter % 8) * 25;

    const newWindow: AppWindow = {
      id,
      app,
      title: def.title,
      icon: def.icon,
      isMinimized: false,
      isMaximized: false,
      zIndex: ++zIndexCounter,
      position: {
        x: Math.max(20, (iw - def.defaultSize.width) / 2 + offset - 100),
        y: Math.max(20, (ih - def.defaultSize.height) / 2 + offset - 60),
      },
      size: def.defaultSize,
    };

    set((state) => ({
      windows: [...state.windows, newWindow],
      activeWindowId: id,
    }));
  },

  closeWindow: (id) =>
    set((state) => ({
      windows: state.windows.filter((w) => w.id !== id),
      activeWindowId: state.activeWindowId === id ? null : state.activeWindowId,
    })),

  minimizeWindow: (id) =>
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === id ? { ...w, isMinimized: true } : w
      ),
      activeWindowId: state.activeWindowId === id ? null : state.activeWindowId,
    })),

  maximizeWindow: (id) =>
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === id ? { ...w, isMaximized: !w.isMaximized } : w
      ),
    })),

  focusWindow: (id) =>
    set((state) => ({
      activeWindowId: id,
      windows: state.windows.map((w) =>
        w.id === id ? { ...w, zIndex: ++zIndexCounter, isMinimized: false } : w
      ),
    })),

  updateWindowPosition: (id, position) =>
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === id ? { ...w, position } : w
      ),
    })),

  updateWindowSize: (id, size) =>
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === id ? { ...w, size } : w
      ),
    })),
}));

import { create } from "zustand";

// ---- UI Store Types ----

type SidebarState = "expanded" | "collapsed" | "mobile-open" | "mobile-closed";
type Theme = "light" | "dark" | "system";

interface CommandPaletteState {
  isOpen: boolean;
  search: string;
}

interface ModalState {
  id: string;
  isOpen: boolean;
  data?: Record<string, unknown>;
}

interface UIState {
  // Sidebar
  sidebar: SidebarState;
  setSidebar: (state: SidebarState) => void;
  toggleSidebar: () => void;

  // Theme
  theme: Theme;
  setTheme: (theme: Theme) => void;

  // Command Palette
  commandPalette: CommandPaletteState;
  openCommandPalette: () => void;
  closeCommandPalette: () => void;
  setCommandPaletteSearch: (search: string) => void;

  // Modals
  modals: ModalState[];
  openModal: (id: string, data?: Record<string, unknown>) => void;
  closeModal: (id: string) => void;
  isModalOpen: (id: string) => boolean;
  getModalData: (id: string) => Record<string, unknown> | undefined;

  // Global Loading
  isGlobalLoading: boolean;
  setGlobalLoading: (isLoading: boolean) => void;

  // Notifications Panel
  isNotificationsOpen: boolean;
  setNotificationsOpen: (isOpen: boolean) => void;
  toggleNotifications: () => void;
}

// ---- UI Store ----

export const useUIStore = create<UIState>((set, get) => ({
  // Sidebar
  sidebar: "expanded",
  setSidebar: (state) => set({ sidebar: state }),
  toggleSidebar: () =>
    set((state) => {
      if (state.sidebar === "expanded") return { sidebar: "collapsed" };
      if (state.sidebar === "collapsed") return { sidebar: "expanded" };
      if (state.sidebar === "mobile-open") return { sidebar: "mobile-closed" };
      return { sidebar: "mobile-open" };
    }),

  // Theme
  theme: "system",
  setTheme: (theme) => set({ theme }),

  // Command Palette
  commandPalette: { isOpen: false, search: "" },
  openCommandPalette: () =>
    set({ commandPalette: { isOpen: true, search: "" } }),
  closeCommandPalette: () =>
    set({ commandPalette: { isOpen: false, search: "" } }),
  setCommandPaletteSearch: (search) =>
    set((state) => ({ commandPalette: { ...state.commandPalette, search } })),

  // Modals
  modals: [],
  openModal: (id, data) =>
    set((state) => {
      const filtered = state.modals.filter((m) => m.id !== id);
      return { modals: [...filtered, { id, isOpen: true, data }] };
    }),
  closeModal: (id) =>
    set((state) => ({
      modals: state.modals.filter((m) => m.id !== id),
    })),
  isModalOpen: (id) => get().modals.some((m) => m.id === id && m.isOpen),
  getModalData: (id) => get().modals.find((m) => m.id === id)?.data,

  // Global Loading
  isGlobalLoading: false,
  setGlobalLoading: (isLoading) => set({ isGlobalLoading: isLoading }),

  // Notifications Panel
  isNotificationsOpen: false,
  setNotificationsOpen: (isOpen) => set({ isNotificationsOpen: isOpen }),
  toggleNotifications: () =>
    set((state) => ({ isNotificationsOpen: !state.isNotificationsOpen })),
}));

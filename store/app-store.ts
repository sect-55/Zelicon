import { create } from 'zustand';

interface AppState {
  modalOpen: boolean;
  importModalIconId: string | null;
  openModal: (iconId?: string) => void;
  closeModal: () => void;
  openImportModal: (iconId: string) => void;
  closeImportModal: () => void;
  // legacy no-ops kept so old imports don't break
  isUnlocked: boolean;
  xIconImported: boolean;
  importHistory: { iconId: string; importedAt: number }[];
  shareSubmitted: boolean;
  sharePostUrl: string | null;
  shareUnlockAt: number | null;
  importXIcon: () => void;
  recordImport: (iconId: string) => void;
  getUnlockedCount: () => number;
  canImport: (iconIndex: number) => boolean;
  getDaysUntilUnlock: (iconIndex: number) => number;
  unlockAll: () => void;
  submitShare: (postUrl: string) => void;
}

export const useAppStore = create<AppState>()((set) => ({
  modalOpen: false,
  importModalIconId: null,
  isUnlocked: true, // always unlocked — everything free
  xIconImported: true,
  importHistory: [],
  shareSubmitted: false,
  sharePostUrl: null,
  shareUnlockAt: null,

  openModal: () => set({ modalOpen: true }),
  closeModal: () => set({ modalOpen: false }),
  openImportModal: (iconId) => set({ importModalIconId: iconId }),
  closeImportModal: () => set({ importModalIconId: null }),

  // All no-ops — nothing is locked
  importXIcon: () => {},
  recordImport: () => {},
  getUnlockedCount: () => 20,
  canImport: () => true,
  getDaysUntilUnlock: () => 0,
  unlockAll: () => {},
  submitShare: () => {},
}));

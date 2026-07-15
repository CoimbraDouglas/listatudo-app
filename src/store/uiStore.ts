import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Preferencias } from '../models/types';

// Estado leve de UI + preferências (persistidas em localStorage).
// A fonte da verdade dos DADOS continua sendo o Dexie.
interface UIState extends Preferencias {
  setComportamentoComprado: (v: Preferencias['comportamentoComprado']) => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      moeda: 'BRL',
      locale: 'pt-BR',
      comportamentoComprado: 'fim',
      setComportamentoComprado: (comportamentoComprado) =>
        set({ comportamentoComprado }),
    }),
    { name: 'listatudo-prefs' },
  ),
);

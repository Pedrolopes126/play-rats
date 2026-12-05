import { create } from 'zustand';
import type { ModoConteudo } from '@/content/tipos';
import { gravarJson, lerJson } from '@/lib/storage';

const CHAVE = '@playrats/preferencias';

type Estado = {
  modo: ModoConteudo;
  hidratado: boolean;
  hidratar: () => Promise<void>;
  definirModo: (modo: ModoConteudo) => void;
};

function extrairModo(valor: unknown): ModoConteudo | null {
  if (typeof valor !== 'object' || valor === null) return null;
  const modo = (valor as { modo?: unknown }).modo;
  if (modo === 'leve' || modo === 'adulto') return modo;
  return null;
}

export const usePreferenciasStore = create<Estado>((set, get) => ({
  modo: 'leve',
  hidratado: false,
  hidratar: async () => {
    if (get().hidratado) return;
    const modo = extrairModo(await lerJson(CHAVE));
    set((estado) => {
      if (estado.hidratado) return estado;
      return { modo: modo ?? estado.modo, hidratado: true };
    });
  },
  definirModo: (modo) => {
    set({ modo });
    void gravarJson(CHAVE, { modo });
  },
}));

import { create } from 'zustand';
import { criarId } from '@/lib/id';

export type EntradaPlacar = {
  id: string;
  jogoId: string;
  jogoNome: string;
  resumo: string;
  quando: number;
};

type NovaEntrada = {
  jogoId: string;
  jogoNome: string;
  resumo: string;
};

type Estado = {
  entradas: EntradaPlacar[];
  registrar: (entrada: NovaEntrada) => void;
  limpar: () => void;
};

export const useSessaoStore = create<Estado>((set) => ({
  entradas: [],
  registrar: (entrada) => {
    const item: EntradaPlacar = {
      ...entrada,
      id: criarId(),
      quando: Date.now(),
    };
    set((estado) => ({ entradas: [item, ...estado.entradas].slice(0, 30) }));
  },
  limpar: () => set({ entradas: [] }),
}));

export function registrarPartida(entrada: NovaEntrada): void {
  useSessaoStore.getState().registrar(entrada);
}

export function horaDaEntrada(quando: number): string {
  return new Date(quando).toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

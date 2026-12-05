import { create } from 'zustand';
import { criarId } from '@/lib/id';
import { LIMITE_JOGADORES, chaveNome, normalizarNome, validarNome } from '@/lib/nomes';
import { gravarJson, lerJson } from '@/lib/storage';

const CHAVE = '@playrats/jogadores';

export type Jogador = {
  id: string;
  nome: string;
};

type Estado = {
  jogadores: Jogador[];
  hidratado: boolean;
  hidratar: () => Promise<void>;
  adicionar: (bruto: string) => string | null;
  remover: (id: string) => void;
  mover: (id: string, direcao: -1 | 1) => void;
};

function validarLista(valor: unknown): Jogador[] {
  if (!Array.isArray(valor)) return [];
  const lista: Jogador[] = [];
  const ids = new Set<string>();
  const nomes = new Set<string>();
  for (const item of valor) {
    if (typeof item !== 'object' || item === null) continue;
    const registro = item as Record<string, unknown>;
    if (typeof registro.id !== 'string' || typeof registro.nome !== 'string') continue;
    const nome = normalizarNome(registro.nome);
    if (validarNome(nome) || ids.has(registro.id) || nomes.has(chaveNome(nome))) continue;
    ids.add(registro.id);
    nomes.add(chaveNome(nome));
    lista.push({ id: registro.id, nome });
  }
  return lista;
}

export const useJogadoresStore = create<Estado>((set, get) => ({
  jogadores: [],
  hidratado: false,
  hidratar: async () => {
    if (get().hidratado) return;
    const salvos = validarLista(await lerJson(CHAVE));
    set((estado) => {
      if (estado.hidratado) return estado;
      if (estado.jogadores.length > 0) return { hidratado: true };
      return { jogadores: salvos, hidratado: true };
    });
  },
  adicionar: (bruto) => {
    const nome = normalizarNome(bruto);
    const erro = validarNome(nome);
    if (erro) return erro;
    const atual = get().jogadores;
    if (atual.length >= LIMITE_JOGADORES) {
      return `A lista cabe ${LIMITE_JOGADORES} pessoas.`;
    }
    if (atual.some((jogador) => chaveNome(jogador.nome) === chaveNome(nome))) {
      return 'Esse nome já está na lista.';
    }
    const jogadores = [...atual, { id: criarId(), nome }];
    set({ jogadores });
    void gravarJson(CHAVE, jogadores);
    return null;
  },
  remover: (id) => {
    const jogadores = get().jogadores.filter((jogador) => jogador.id !== id);
    set({ jogadores });
    void gravarJson(CHAVE, jogadores);
  },
  mover: (id, direcao) => {
    const lista = [...get().jogadores];
    const indice = lista.findIndex((jogador) => jogador.id === id);
    const destino = indice + direcao;
    if (indice < 0 || destino < 0 || destino >= lista.length) return;
    const [item] = lista.splice(indice, 1);
    if (!item) return;
    lista.splice(destino, 0, item);
    set({ jogadores: lista });
    void gravarJson(CHAVE, lista);
  },
}));

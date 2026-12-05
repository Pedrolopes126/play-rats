import { create } from 'zustand';
import { PALAVRAS } from '@/content';
import type { Palavra } from '@/content/tipos';
import { registrarPartida } from '@/store/sessao';
import type { Jogador } from '@/store/jogadores';
import {
  CATEGORIA_ALEATORIA,
  MIN_JOGADORES,
  apurarVotos,
  escolherItem,
  escolherPalavra,
  sortearIndice,
  sortearSentido,
  type Sentido,
} from './logic';

export type { Sentido };
type ResultadoImpostor = 'jogadores' | 'impostor';

type Fase = 'preparo' | 'revelacao' | 'falas' | 'votacao' | 'empate' | 'resultado';

type Segredo = {
  fase: Fase;
  jogadores: Jogador[];
  palavra: Palavra | null;
  dica: string | null;
  impostorId: string | null;
  indiceRevelacao: number;
  revelado: boolean;
  indiceInicial: number;
  sentido: Sentido;
  rodadaFalas: number;
  votos: string[];
  votanteIndice: number;
  escolhendo: boolean;
  votacaoFechada: boolean;
  resultado: ResultadoImpostor | null;
};

type Estado = Segredo & {
  categoria: string;
  idsSelecionados: string[];
  definirCategoria: (categoria: string) => void;
  alternarJogador: (id: string) => void;
  definirSelecao: (ids: string[]) => void;
  comecar: (jogadores: Jogador[]) => string | null;
  revelar: () => void;
  ocultar: () => void;
  pular: () => void;
  abrirVotacao: () => void;
  abrirCedula: () => void;
  votar: (alvoId: string) => void;
  apurar: () => void;
  continuarDepoisDoEmpate: () => void;
  jogarDeNovo: () => boolean;
  reiniciar: () => void;
};

function limparSegredo(): Segredo {
  return {
    fase: 'preparo',
    jogadores: [],
    palavra: null,
    dica: null,
    impostorId: null,
    indiceRevelacao: 0,
    revelado: false,
    indiceInicial: 0,
    sentido: 'horario',
    rodadaFalas: 1,
    votos: [],
    votanteIndice: 0,
    escolhendo: false,
    votacaoFechada: false,
    resultado: null,
  };
}

function sortearPartida(jogadores: Jogador[], categoria: string, evitar?: string): Segredo | null {
  const palavra = escolherPalavra(PALAVRAS, categoria, evitar);
  if (!palavra) return null;
  const dica = escolherItem(palavra.dicas);
  const impostor = escolherItem(jogadores);
  return {
    ...limparSegredo(),
    fase: 'revelacao',
    jogadores,
    palavra,
    dica,
    impostorId: impostor.id,
    indiceInicial: sortearIndice(jogadores.length),
    sentido: sortearSentido(),
  };
}

export const useImpostorStore = create<Estado>((set, get) => ({
  categoria: CATEGORIA_ALEATORIA,
  idsSelecionados: [],
  ...limparSegredo(),
  definirCategoria: (categoria) => set({ categoria }),
  alternarJogador: (id) => {
    const atual = get().idsSelecionados;
    set({
      idsSelecionados: atual.includes(id) ? atual.filter((item) => item !== id) : [...atual, id],
    });
  },
  definirSelecao: (ids) => set({ idsSelecionados: ids }),
  comecar: (lista) => {
    if (lista.length < MIN_JOGADORES) {
      return `O Impostor precisa de pelo menos ${MIN_JOGADORES} jogadores.`;
    }
    const partida = sortearPartida(lista, get().categoria);
    if (!partida) return 'Não há palavras leves nessa categoria.';
    set(partida);
    return null;
  },
  revelar: () => set({ revelado: true }),
  ocultar: () => {
    const { indiceRevelacao, jogadores, revelado } = get();
    if (!revelado) return;
    if (indiceRevelacao >= jogadores.length - 1) {
      set({ revelado: false, fase: 'falas' });
      return;
    }
    set({ revelado: false, indiceRevelacao: indiceRevelacao + 1 });
  },
  pular: () => set((estado) => ({ rodadaFalas: estado.rodadaFalas + 1 })),
  abrirVotacao: () =>
    set({
      fase: 'votacao',
      votos: [],
      votanteIndice: 0,
      escolhendo: false,
      votacaoFechada: false,
    }),
  abrirCedula: () => set({ escolhendo: true }),
  votar: (alvoId) => {
    const { votos, jogadores, votanteIndice, escolhendo } = get();
    if (!escolhendo) return;
    const votante = jogadores[votanteIndice];
    if (!votante || votante.id === alvoId) return;
    const novos = [...votos, alvoId];
    const fechou = novos.length >= jogadores.length;
    set({
      votos: novos,
      escolhendo: false,
      votacaoFechada: fechou,
      votanteIndice: fechou ? votanteIndice : votanteIndice + 1,
    });
  },
  apurar: () => {
    const estado = get();
    if (
      estado.fase !== 'votacao' ||
      !estado.votacaoFechada ||
      !estado.impostorId ||
      !estado.palavra
    ) {
      return;
    }
    if (estado.votos.length !== estado.jogadores.length) return;
    const apuracao = apurarVotos(estado.votos, estado.impostorId);
    if (apuracao.tipo === 'empate') {
      set({ fase: 'empate', votacaoFechada: false, escolhendo: false });
      return;
    }
    const impostor = estado.jogadores.find((jogador) => jogador.id === estado.impostorId);
    const nome = impostor?.nome ?? 'Impostor';
    const resumo =
      apuracao.tipo === 'jogadores'
        ? `Jogadores venceram · ${estado.palavra.palavra} · impostor ${nome}`
        : `${nome} (impostor) venceu · ${estado.palavra.palavra}`;
    registrarPartida({ jogoId: 'impostor', jogoNome: 'Impostor', resumo });
    set({ fase: 'resultado', resultado: apuracao.tipo, votacaoFechada: false });
  },
  continuarDepoisDoEmpate: () =>
    set((estado) => ({
      fase: 'falas',
      rodadaFalas: estado.rodadaFalas + 1,
      votos: [],
      votanteIndice: 0,
      escolhendo: false,
      votacaoFechada: false,
    })),
  jogarDeNovo: () => {
    const { jogadores, categoria, palavra } = get();
    if (jogadores.length < MIN_JOGADORES) return false;
    const partida = sortearPartida(jogadores, categoria, palavra?.palavra);
    if (!partida) return false;
    set(partida);
    return true;
  },
  reiniciar: () => set(limparSegredo()),
}));

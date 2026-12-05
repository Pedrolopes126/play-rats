import { create } from 'zustand';
import { chaveNome, normalizarNome, validarNome } from '@/lib/nomes';
import { registrarPartida } from '@/store/sessao';
import {
  VITORIAS_DA_SERIE,
  avaliarTabuleiro,
  jogar,
  proximoIndicePartida,
  quemComeca,
  serieEncerrada,
  somarPonto,
  tabuleiroVazio,
  type Celula,
  type Marca,
} from './logic';

type Fase = 'preparo' | 'rodada' | 'resultado';
type Motivo = 'vitoria' | 'empate' | null;

type Estado = {
  fase: Fase;
  nomeX: string;
  nomeO: string;
  tabuleiro: Celula[];
  vez: Marca;
  indicePartida: number;
  pontosX: number;
  pontosO: number;
  linhaVencedora: number[] | null;
  partidaEncerrada: boolean;
  motivoFim: Motivo;
  serieFechada: boolean;
  definirNomeX: (nome: string) => void;
  definirNomeO: (nome: string) => void;
  comecar: () => string | null;
  marcar: (indice: number) => void;
  avancar: () => void;
  revanche: () => void;
  trocarJogadores: () => void;
  reiniciar: () => void;
};

function partidaLimpa(nomeX: string, nomeO: string) {
  return {
    fase: 'rodada' as const,
    nomeX,
    nomeO,
    tabuleiro: tabuleiroVazio(),
    vez: quemComeca(0),
    indicePartida: 0,
    pontosX: 0,
    pontosO: 0,
    linhaVencedora: null as number[] | null,
    partidaEncerrada: false,
    motivoFim: null as Motivo,
    serieFechada: false,
  };
}

export const useVelhaStore = create<Estado>((set, get) => ({
  ...partidaLimpa('', ''),
  fase: 'preparo',
  definirNomeX: (nome) => set({ nomeX: nome }),
  definirNomeO: (nome) => set({ nomeO: nome }),
  comecar: () => {
    const nomeX = normalizarNome(get().nomeX);
    const nomeO = normalizarNome(get().nomeO);
    const erroX = validarNome(nomeX);
    if (erroX) return `Jogador X: ${erroX}`;
    const erroO = validarNome(nomeO);
    if (erroO) return `Jogador O: ${erroO}`;
    if (chaveNome(nomeX) === chaveNome(nomeO)) return 'Escolha dois nomes diferentes.';
    set(partidaLimpa(nomeX, nomeO));
    return null;
  },
  marcar: (indice) => {
    const estado = get();
    if (estado.fase !== 'rodada' || estado.partidaEncerrada) return;
    const proximo = jogar(estado.tabuleiro, indice, estado.vez);
    if (!proximo) return;
    const avaliacao = avaliarTabuleiro(proximo);
    if (avaliacao.vencedor) {
      const pontos = somarPonto(estado.pontosX, estado.pontosO, avaliacao.vencedor);
      const fechou = serieEncerrada(pontos.pontosX, pontos.pontosO);
      if (fechou) {
        const meus = avaliacao.vencedor === 'X' ? pontos.pontosX : pontos.pontosO;
        const deles = avaliacao.vencedor === 'X' ? pontos.pontosO : pontos.pontosX;
        const nome = avaliacao.vencedor === 'X' ? estado.nomeX : estado.nomeO;
        registrarPartida({
          jogoId: 'velha',
          jogoNome: 'Jogo da Velha',
          resumo: `${nome} venceu a série por ${meus} a ${deles}`,
        });
      }
      set({
        tabuleiro: proximo,
        ...pontos,
        linhaVencedora: avaliacao.linha ? [...avaliacao.linha] : null,
        partidaEncerrada: true,
        motivoFim: 'vitoria',
        serieFechada: fechou,
      });
      return;
    }
    if (avaliacao.cheio) {
      set({
        tabuleiro: proximo,
        partidaEncerrada: true,
        motivoFim: 'empate',
        linhaVencedora: null,
      });
      return;
    }
    set({
      tabuleiro: proximo,
      vez: estado.vez === 'X' ? 'O' : 'X',
    });
  },
  avancar: () => {
    const estado = get();
    if (estado.serieFechada) {
      set({ fase: 'resultado' });
      return;
    }
    if (!estado.motivoFim) return;
    const indice = proximoIndicePartida(estado.indicePartida, estado.motivoFim);
    set({
      indicePartida: indice,
      tabuleiro: tabuleiroVazio(),
      vez: quemComeca(indice),
      linhaVencedora: null,
      partidaEncerrada: false,
      motivoFim: null,
    });
  },
  revanche: () => set(partidaLimpa(get().nomeX, get().nomeO)),
  trocarJogadores: () =>
    set({
      ...partidaLimpa(get().nomeX, get().nomeO),
      fase: 'preparo',
    }),
  reiniciar: () =>
    set({
      ...partidaLimpa(get().nomeX, get().nomeO),
      fase: 'preparo',
    }),
}));

export { VITORIAS_DA_SERIE };

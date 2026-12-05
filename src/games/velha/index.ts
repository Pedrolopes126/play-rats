import type { DefinicaoJogo } from '../types';
import { JOGADORES } from './logic';
import { Resultado } from './Resultado';
import { Rodada } from './Rodada';
import { Setup } from './Setup';
import { useVelhaStore } from './store';
import { Tela } from './Tela';

export const velha: DefinicaoJogo = {
  id: 'velha',
  nome: 'Jogo da Velha',
  descricao: 'X e O, melhor de 3. Quem fizer 2 vitórias leva a série.',
  emoji: '✖️',
  minJogadores: JOGADORES,
  maxJogadores: JOGADORES,
  aplicaModoAdulto: false,
  notaModo: 'Não usa textos do modo de conteúdo.',
  reiniciar: () => useVelhaStore.getState().reiniciar(),
  Setup,
  Rodada,
  Resultado,
  Tela,
};

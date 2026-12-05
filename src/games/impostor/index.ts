import type { DefinicaoJogo } from '../types';
import { MIN_JOGADORES } from './logic';
import { Resultado } from './Resultado';
import { Rodada } from './Rodada';
import { Setup } from './Setup';
import { useImpostorStore } from './store';
import { Tela } from './Tela';

export const impostor: DefinicaoJogo = {
  id: 'impostor',
  nome: 'Impostor',
  descricao: 'Um de vocês não viu a palavra. Descubram quem é, sem relógio.',
  emoji: '🕵️',
  minJogadores: MIN_JOGADORES,
  maxJogadores: null,
  aplicaModoAdulto: false,
  notaModo: 'Palavras sempre leves. O modo adulto não se aplica.',
  reiniciar: () => useImpostorStore.getState().reiniciar(),
  Setup,
  Rodada,
  Resultado,
  Tela,
};

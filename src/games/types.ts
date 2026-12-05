import type { ComponentType } from 'react';

/**
 * Todo jogo expõe a mesma forma: ficha, preparo, rodada, resultado e a tela que
 * alterna entre elas. Para incluir um jogo novo, implemente esta interface e
 * registre o objeto em `src/games/registry.ts`. A rota `/jogo/[id]` já abre a Tela.
 */
export type DefinicaoJogo = {
  id: string;
  nome: string;
  descricao: string;
  emoji: string;
  minJogadores: number;
  maxJogadores: number | null;
  aplicaModoAdulto: boolean;
  notaModo: string;
  reiniciar: () => void;
  Setup: ComponentType;
  Rodada: ComponentType;
  Resultado: ComponentType;
  Tela: ComponentType;
};

import type { DefinicaoJogo } from './types';
import { impostor } from './impostor';
import { velha } from './velha';

/**
 * Jogos da central. Um jogo novo entra nesta lista — a rota /jogo/[id] já existe.
 */
export const jogos: readonly DefinicaoJogo[] = [impostor, velha];

export function buscarJogo(id: string): DefinicaoJogo | null {
  return jogos.find((jogo) => jogo.id === id) ?? null;
}

export function faixaElenco(jogo: DefinicaoJogo): string {
  if (jogo.maxJogadores === null) return `${jogo.minJogadores} ou mais jogadores`;
  if (jogo.maxJogadores === jogo.minJogadores) {
    return jogo.minJogadores === 1 ? '1 jogador' : `${jogo.minJogadores} jogadores`;
  }
  return `${jogo.minJogadores} a ${jogo.maxJogadores} jogadores`;
}

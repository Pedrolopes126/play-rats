import { describe, expect, test } from '@jest/globals';
import {
  LINHAS,
  avaliarTabuleiro,
  jogar,
  proximoIndicePartida,
  quemComeca,
  serieEncerrada,
  tabuleiroVazio,
} from './logic';

describe('detecção de vitória', () => {
  test('reconhece as oito linhas', () => {
    for (const linha of LINHAS) {
      const tabuleiro = tabuleiroVazio();
      for (const indice of linha) {
        tabuleiro[indice] = 'O';
      }
      const resultado = avaliarTabuleiro(tabuleiro);
      expect(resultado.vencedor).toBe('O');
      expect(resultado.linha).toEqual([...linha]);
    }
  });

  test('tabuleiro cheio sem três iguais é empate', () => {
    const tabuleiro = ['X', 'O', 'X', 'X', 'O', 'O', 'O', 'X', 'X'] as const;
    const resultado = avaliarTabuleiro(tabuleiro);
    expect(resultado.vencedor).toBeNull();
    expect(resultado.linha).toBeNull();
    expect(resultado.cheio).toBe(true);
  });

  test('jogada recusa casa ocupada e tabuleiro já decidido', () => {
    const original = tabuleiroVazio();
    const proximo = jogar(original, 4, 'X');
    expect(proximo?.[4]).toBe('X');
    expect(original[4]).toBeNull();
    expect(jogar(proximo ?? original, 4, 'O')).toBeNull();

    const ganho = tabuleiroVazio();
    ganho[0] = 'X';
    ganho[1] = 'X';
    ganho[2] = 'X';
    expect(jogar(ganho, 4, 'O')).toBeNull();
  });
});

describe('melhor de 3', () => {
  test('encerra no primeiro a duas vitórias e empate não conta', () => {
    expect(serieEncerrada(2, 0)).toBe(true);
    expect(serieEncerrada(0, 2)).toBe(true);
    expect(serieEncerrada(1, 1)).toBe(false);
    expect(serieEncerrada(1, 0)).toBe(false);
    expect(proximoIndicePartida(1, 'empate')).toBe(1);
    expect(proximoIndicePartida(1, 'vitoria')).toBe(2);
  });

  test('alterna quem começa a cada partida contada', () => {
    expect(quemComeca(0)).toBe('X');
    expect(quemComeca(1)).toBe('O');
    expect(quemComeca(2)).toBe('X');
  });
});

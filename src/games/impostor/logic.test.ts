import { describe, expect, test } from '@jest/globals';
import type { Palavra } from '@/content/tipos';
import {
  CATEGORIA_ALEATORIA,
  apurarVotos,
  escolherPalavra,
  montarOrdemFala,
  palavrasDaPartida,
  sortearSentido,
} from './logic';

const PALAVRAS: Palavra[] = [
  { categoria: 'Lugares', nivel: 'leve', palavra: 'Praia', dicas: ['Verão', 'Areia'] },
  { categoria: 'Lugares', nivel: 'leve', palavra: 'Escola', dicas: ['Aula', 'Lousa'] },
  { categoria: 'Lugares', nivel: 'adulto', palavra: 'Proibido', dicas: ['Segredo', 'Noite'] },
  { categoria: 'Comidas', nivel: 'leve', palavra: 'Pizza', dicas: ['Fatia', 'Forno'] },
];

describe('apuração do Impostor', () => {
  test('empate quando ninguém fica sozinho na frente', () => {
    expect(apurarVotos(['b', 'c', 'a'], 'a')).toEqual({ tipo: 'empate' });
  });

  test('empate no topo não elimina o impostor', () => {
    expect(apurarVotos(['a', 'a', 'b', 'b'], 'a')).toEqual({ tipo: 'empate' });
    expect(Object.keys(apurarVotos(['a', 'a', 'b', 'b'], 'a'))).toEqual(['tipo']);
  });

  test('jogadores vencem quando o impostor é o mais votado', () => {
    expect(apurarVotos(['a', 'a', 'b'], 'a')).toEqual({ tipo: 'jogadores' });
  });

  test('impostor vence quando outra pessoa é a mais votada', () => {
    expect(apurarVotos(['b', 'b', 'a'], 'a')).toEqual({ tipo: 'impostor' });
  });
});

describe('sorteio de palavras leves', () => {
  test('ignora o modo adulto e respeita a categoria', () => {
    expect(palavrasDaPartida(PALAVRAS, 'Lugares').map((item) => item.palavra)).toEqual([
      'Praia',
      'Escola',
    ]);
    expect(palavrasDaPartida(PALAVRAS, CATEGORIA_ALEATORIA)).toHaveLength(3);
  });

  test('evita repetir a palavra da partida anterior', () => {
    const escolhida = escolherPalavra(PALAVRAS, 'Lugares', 'Praia', () => 0);
    expect(escolhida?.palavra).toBe('Escola');
  });

  test('sentido e ordem da roda', () => {
    expect(sortearSentido(() => 0.1)).toBe('horario');
    expect(sortearSentido(() => 0.9)).toBe('anti-horario');
    expect(montarOrdemFala(['Ana', 'Bia', 'Caio', 'Duda'], 1, 'horario')).toEqual([
      'Bia',
      'Caio',
      'Duda',
      'Ana',
    ]);
    expect(montarOrdemFala(['Ana', 'Bia', 'Caio', 'Duda'], 1, 'anti-horario')).toEqual([
      'Bia',
      'Ana',
      'Duda',
      'Caio',
    ]);
  });
});

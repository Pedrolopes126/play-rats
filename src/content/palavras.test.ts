import { describe, expect, test } from '@jest/globals';
import bruto from './palavras.json';

type Item = {
  categoria: string;
  nivel: string;
  palavra: string;
  dicas: string[];
};

function semAcento(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();
}

describe('acervo de palavras', () => {
  test('traz cerca de 60 palavras leves com dicas que não entregam a resposta', () => {
    expect(Array.isArray(bruto)).toBe(true);
    const itens = bruto as Item[];
    const leves = itens.filter((item) => item.nivel === 'leve');
    expect(leves.length).toBeGreaterThanOrEqual(60);

    const categorias = new Set(leves.map((item) => item.categoria));
    for (const categoria of [
      'Lugares',
      'Comidas',
      'Animais',
      'Objetos',
      'Profissões',
      'Esportes',
    ]) {
      const quantidade = leves.filter((item) => item.categoria === categoria).length;
      expect(quantidade).toBeGreaterThanOrEqual(8);
      expect(categorias.has(categoria)).toBe(true);
    }

    const vistas = new Set<string>();
    for (const item of leves) {
      expect(item.palavra.trim().length).toBeGreaterThan(1);
      expect(item.dicas.length).toBeGreaterThanOrEqual(2);
      expect(item.dicas.length).toBeLessThanOrEqual(3);
      const chave = semAcento(item.palavra);
      expect(vistas.has(chave)).toBe(false);
      vistas.add(chave);
      for (const dica of item.dicas) {
        expect(semAcento(dica).includes(chave)).toBe(false);
      }
    }
  });
});

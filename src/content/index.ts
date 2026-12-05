import bruto from './palavras.json';
import type { ModoConteudo, Palavra } from './tipos';

function ehPalavra(valor: unknown): valor is Palavra {
  if (typeof valor !== 'object' || valor === null) return false;
  const item = valor as Record<string, unknown>;
  const dicasValidas =
    Array.isArray(item.dicas) &&
    item.dicas.length >= 1 &&
    item.dicas.length <= 3 &&
    item.dicas.every((dica) => typeof dica === 'string' && dica.trim().length > 0);
  return (
    typeof item.categoria === 'string' &&
    item.categoria.trim().length > 0 &&
    (item.nivel === 'leve' || item.nivel === 'adulto') &&
    typeof item.palavra === 'string' &&
    item.palavra.trim().length > 0 &&
    dicasValidas
  );
}

export function carregarPalavras(): Palavra[] {
  if (!Array.isArray(bruto)) return [];
  return bruto.filter(ehPalavra);
}

export const PALAVRAS = carregarPalavras();

export function categoriasDoNivel(palavras: readonly Palavra[], nivel: ModoConteudo): string[] {
  const vistas: string[] = [];
  for (const item of palavras) {
    if (item.nivel !== nivel) continue;
    if (!vistas.includes(item.categoria)) vistas.push(item.categoria);
  }
  return vistas;
}

export type { ModoConteudo, Palavra };

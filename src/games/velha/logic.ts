export type Marca = 'X' | 'O';
export type Celula = Marca | null;

export const VITORIAS_DA_SERIE = 2;
export const JOGADORES = 2;

export const LINHAS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
] as const;

export type ResultadoTabuleiro = {
  vencedor: Marca | null;
  linha: readonly number[] | null;
  cheio: boolean;
};

export function tabuleiroVazio(): Celula[] {
  return [null, null, null, null, null, null, null, null, null];
}

export function avaliarTabuleiro(tabuleiro: readonly Celula[]): ResultadoTabuleiro {
  for (const linha of LINHAS) {
    const [a, b, c] = linha;
    const marca = a === undefined ? null : tabuleiro[a];
    if (
      marca &&
      b !== undefined &&
      c !== undefined &&
      marca === tabuleiro[b] &&
      marca === tabuleiro[c]
    ) {
      return {
        vencedor: marca,
        linha,
        cheio: tabuleiro.every((celula) => celula !== null),
      };
    }
  }
  return {
    vencedor: null,
    linha: null,
    cheio: tabuleiro.every((celula) => celula !== null),
  };
}

export function jogar(tabuleiro: readonly Celula[], indice: number, marca: Marca): Celula[] | null {
  if (indice < 0 || indice > 8) return null;
  if (tabuleiro[indice] !== null) return null;
  if (avaliarTabuleiro(tabuleiro).vencedor) return null;
  const proximo = [...tabuleiro];
  proximo[indice] = marca;
  return proximo;
}

export function serieEncerrada(pontosX: number, pontosO: number): boolean {
  return pontosX >= VITORIAS_DA_SERIE || pontosO >= VITORIAS_DA_SERIE;
}

export function quemComeca(indicePartida: number): Marca {
  return indicePartida % 2 === 0 ? 'X' : 'O';
}

/** Empate não conta: a mesma pessoa começa de novo. Vitória passa a vez. */
export function proximoIndicePartida(indiceAtual: number, motivo: 'vitoria' | 'empate'): number {
  if (motivo === 'empate') return indiceAtual;
  return indiceAtual + 1;
}

export function somarPonto(
  pontosX: number,
  pontosO: number,
  vencedor: Marca,
): { pontosX: number; pontosO: number } {
  if (vencedor === 'X') return { pontosX: pontosX + 1, pontosO };
  return { pontosX, pontosO: pontosO + 1 };
}

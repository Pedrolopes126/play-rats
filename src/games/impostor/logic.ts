import type { Palavra } from '@/content/tipos';

export const MIN_JOGADORES = 3;
export const CATEGORIA_ALEATORIA = 'aleatoria';

export type Sentido = 'horario' | 'anti-horario';

/** A apuração só devolve o desfecho. Não carrega quem votou em quem. */
export type Apuracao = {
  tipo: 'empate' | 'jogadores' | 'impostor';
};

/**
 * Empate no mais votado não elimina ninguém.
 * Se o único mais votado é o impostor, os jogadores vencem.
 * Se é outra pessoa, o impostor vence na hora.
 */
export function apurarVotos(votos: readonly string[], impostorId: string): Apuracao {
  const contagem = new Map<string, number>();
  for (const voto of votos) {
    contagem.set(voto, (contagem.get(voto) ?? 0) + 1);
  }

  let maximo = 0;
  for (const total of contagem.values()) {
    if (total > maximo) maximo = total;
  }

  const lideres = [...contagem.entries()]
    .filter(([, total]) => total === maximo && maximo > 0)
    .map(([id]) => id);

  if (lideres.length !== 1) return { tipo: 'empate' };
  if (lideres[0] === impostorId) return { tipo: 'jogadores' };
  return { tipo: 'impostor' };
}

export function sortearIndice(tamanho: number, aleatorio: () => number = Math.random): number {
  if (tamanho <= 0) {
    throw new Error('Não há itens para sortear.');
  }
  const bruto = Math.floor(aleatorio() * tamanho);
  if (bruto < 0) return 0;
  if (bruto >= tamanho) return tamanho - 1;
  return bruto;
}

export function sortearSentido(aleatorio: () => number = Math.random): Sentido {
  return aleatorio() < 0.5 ? 'horario' : 'anti-horario';
}

export function escolherItem<T>(itens: readonly T[], aleatorio: () => number = Math.random): T {
  const item = itens[sortearIndice(itens.length, aleatorio)];
  if (item === undefined) {
    throw new Error('Sorteio fora da lista.');
  }
  return item;
}

/** O Impostor só usa palavras leves, mesmo com o modo adulto ligado. */
export function palavrasDaPartida(palavras: readonly Palavra[], categoria: string): Palavra[] {
  return palavras.filter((item) => {
    if (item.nivel !== 'leve') return false;
    if (item.dicas.length === 0) return false;
    if (categoria !== CATEGORIA_ALEATORIA && item.categoria !== categoria) return false;
    return true;
  });
}

export function escolherPalavra(
  palavras: readonly Palavra[],
  categoria: string,
  evitar?: string,
  aleatorio: () => number = Math.random,
): Palavra | null {
  const base = palavrasDaPartida(palavras, categoria);
  if (base.length === 0) return null;
  const semRepetir = evitar ? base.filter((item) => item.palavra !== evitar) : base;
  const pool = semRepetir.length > 0 ? semRepetir : base;
  return escolherItem(pool, aleatorio);
}

export function montarOrdemFala(
  nomes: readonly string[],
  indiceInicial: number,
  sentido: Sentido,
): string[] {
  const total = nomes.length;
  if (total === 0) return [];
  const passo = sentido === 'horario' ? 1 : total - 1;
  const ordem: string[] = [];
  for (let i = 0; i < total; i += 1) {
    const nome = nomes[(indiceInicial + passo * i) % total];
    if (nome) ordem.push(nome);
  }
  return ordem;
}

export function rotuloSentido(sentido: Sentido): string {
  return sentido === 'horario' ? 'horário' : 'anti-horário';
}

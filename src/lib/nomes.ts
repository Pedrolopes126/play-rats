export const TAMANHO_MINIMO_NOME = 2;
export const TAMANHO_MAXIMO_NOME = 18;
export const LIMITE_JOGADORES = 16;

export function normalizarNome(bruto: string): string {
  return bruto.trim().replace(/\s+/g, ' ');
}

export function chaveNome(nome: string): string {
  return nome
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('pt-BR');
}

export function validarNome(bruto: string): string | null {
  const nome = normalizarNome(bruto);
  if (nome.length < TAMANHO_MINIMO_NOME) {
    return `Use pelo menos ${TAMANHO_MINIMO_NOME} letras.`;
  }
  if (nome.length > TAMANHO_MAXIMO_NOME) {
    return `No máximo ${TAMANHO_MAXIMO_NOME} letras.`;
  }
  return null;
}

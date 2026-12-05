/**
 * Tema único do Play Rats.
 *
 * Cores: `src/theme/colors.ts`.
 * Fontes, tamanhos e espaçamentos: este arquivo.
 *
 * COMO TROCAR
 * - `fontes`: `undefined` usa a fonte do sistema. Para outra, carregue com
 *   expo-font e coloque o nome aqui (ex.: regular: 'Nunito_400Regular').
 * - `tamanhos`, `espaco`, `raios`, `toque` e `opacidade` controlam o resto do app.
 * As telas importam estes tokens de `@/theme` — não use número solto de
 * padding, raio ou tamanho de letra fora daqui, salvo layout pontual (flex, borda).
 */
export { colors, type NomeCor } from './colors';

export const fontes: {
  regular?: string;
  medio?: string;
  negrito?: string;
} = {};

export const pesos = {
  regular: '400',
  medio: '600',
  negrito: '800',
} as const;

export const tamanhos = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 20,
  xl: 28,
  xxl: 40,
  palavra: 48,
} as const;

export const espaco = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const raios = {
  sm: 10,
  md: 16,
  lg: 24,
  full: 999,
} as const;

export const toque = {
  minimo: 56,
  compacto: 44,
} as const;

export const opacidade = {
  desabilitado: 0.45,
  pressionado: 0.82,
} as const;

export const layout = {
  larguraMaxima: 560,
  tabuleiro: 420,
} as const;

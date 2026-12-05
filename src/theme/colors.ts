/**
 * Paleta do Play Rats — tema de ratos de festa (escuro e vibrante).
 *
 * COMO TROCAR O VISUAL
 * 1. Edite as cores neste arquivo.
 * 2. Edite fontes, tamanhos e espaçamentos em `src/theme/index.ts`.
 * 3. Importe sempre de `@/theme`. Não espalhe hex, rgb ou nome de fonte pelas telas.
 * 4. Se mudar `fundo`, copie o mesmo hex para estes campos do `app.json`,
 *    porque a splash nativa não consegue importar este arquivo:
 *    - plugins → expo-splash-screen → backgroundColor
 *    - android → adaptiveIcon → backgroundColor
 */
export const colors = {
  fundo: '#140B1E',
  superficie: '#2A1840',
  superficieAlt: '#3C2358',
  borda: '#5C3D78',
  primaria: '#FF4D8D',
  primariaPress: '#E33678',
  secundaria: '#8B6CFF',
  secundariaPress: '#7454F0',
  destaque: '#FFD23F',
  destaquePress: '#E6B820',
  sucesso: '#3DDC97',
  perigo: '#FF5C7A',
  perigoPress: '#E04568',
  texto: '#FFF6FB',
  textoMuted: '#CDB8DE',
  textoInvertido: '#1A1024',
  overlay: 'rgba(12, 6, 18, 0.82)',
  transparente: 'transparent',
  xis: '#C7B6FF',
  bola: '#FF9BC0',
  vitoria: '#FFD23F',
  impostor: '#FF5C7A',
  jogadores: '#3DDC97',
  toast: '#4A2C6A',
  input: '#1C102C',
} as const;

export type NomeCor = keyof typeof colors;

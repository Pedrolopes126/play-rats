import type { ReactNode } from 'react';
import { Text, type TextStyle } from 'react-native';
import { colors, fontes, pesos, tamanhos, type NomeCor } from '@/theme';

type Variante = 'display' | 'titulo' | 'subtitulo' | 'corpo' | 'legenda' | 'palavra';

type Propriedades = {
  children: ReactNode;
  variante?: Variante;
  cor?: NomeCor;
  centro?: boolean;
  linhas?: number;
  ajusta?: boolean;
};

const ESTILO: Record<
  Variante,
  { fontSize: number; fontWeight: TextStyle['fontWeight']; fonte?: string; cor: NomeCor }
> = {
  display: {
    fontSize: tamanhos.xxl,
    fontWeight: pesos.negrito,
    fonte: fontes.negrito,
    cor: 'texto',
  },
  titulo: { fontSize: tamanhos.xl, fontWeight: pesos.negrito, fonte: fontes.negrito, cor: 'texto' },
  subtitulo: { fontSize: tamanhos.lg, fontWeight: pesos.medio, fonte: fontes.medio, cor: 'texto' },
  corpo: { fontSize: tamanhos.md, fontWeight: pesos.regular, fonte: fontes.regular, cor: 'texto' },
  legenda: {
    fontSize: tamanhos.sm,
    fontWeight: pesos.regular,
    fonte: fontes.regular,
    cor: 'textoMuted',
  },
  palavra: {
    fontSize: tamanhos.palavra,
    fontWeight: pesos.negrito,
    fonte: fontes.negrito,
    cor: 'destaque',
  },
};

export function AppText({
  children,
  variante = 'corpo',
  cor,
  centro = false,
  linhas,
  ajusta = false,
}: Propriedades) {
  const base = ESTILO[variante];
  return (
    <Text
      numberOfLines={linhas}
      adjustsFontSizeToFit={ajusta}
      minimumFontScale={ajusta ? 0.6 : undefined}
      style={{
        color: colors[cor ?? base.cor],
        fontSize: base.fontSize,
        fontWeight: base.fontWeight,
        fontFamily: base.fonte,
        textAlign: centro ? 'center' : 'left',
        lineHeight: Math.round(base.fontSize * 1.25),
      }}
    >
      {children}
    </Text>
  );
}

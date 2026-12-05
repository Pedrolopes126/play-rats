import { Pressable, StyleSheet, View } from 'react-native';
import { colors, espaco, opacidade, raios, toque, type NomeCor } from '@/theme';
import { AppText } from './AppText';

type Variante = 'primario' | 'secundario' | 'fantasma' | 'perigo';

type Propriedades = {
  titulo: string;
  onPress: () => void;
  variante?: Variante;
  desabilitado?: boolean;
  compacto?: boolean;
  formato?: 'bloco' | 'pilula';
  expansivel?: boolean;
};

const APARENCIA: Record<Variante, { fundo: string; press: string; borda: string; texto: NomeCor }> =
  {
    primario: {
      fundo: colors.primaria,
      press: colors.primariaPress,
      borda: colors.primaria,
      texto: 'textoInvertido',
    },
    secundario: {
      fundo: colors.secundaria,
      press: colors.secundariaPress,
      borda: colors.secundaria,
      texto: 'texto',
    },
    fantasma: {
      fundo: colors.transparente,
      press: colors.superficieAlt,
      borda: colors.borda,
      texto: 'texto',
    },
    perigo: {
      fundo: colors.perigo,
      press: colors.perigoPress,
      borda: colors.perigo,
      texto: 'texto',
    },
  };

export function AppButton({
  titulo,
  onPress,
  variante = 'primario',
  desabilitado = false,
  compacto = false,
  formato = 'bloco',
  expansivel = false,
}: Propriedades) {
  const aparencia = APARENCIA[variante];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: desabilitado }}
      accessibilityLabel={titulo}
      disabled={desabilitado}
      onPress={desabilitado ? undefined : onPress}
      style={({ pressed }) => [
        estilos.base,
        compacto ? estilos.compacto : estilos.normal,
        formato === 'pilula' ? estilos.pilula : null,
        expansivel ? estilos.expansivel : null,
        {
          backgroundColor: pressed ? aparencia.press : aparencia.fundo,
          borderColor: aparencia.borda,
          opacity: desabilitado ? opacidade.desabilitado : pressed ? opacidade.pressionado : 1,
        },
      ]}
    >
      <View pointerEvents="none">
        <AppText variante={compacto ? 'corpo' : 'subtitulo'} cor={aparencia.texto} centro>
          {titulo}
        </AppText>
      </View>
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  base: {
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: espaco.md,
  },
  normal: {
    minHeight: toque.minimo,
    borderRadius: raios.lg,
    paddingVertical: espaco.sm,
  },
  compacto: {
    minHeight: toque.compacto,
    borderRadius: raios.md,
    paddingVertical: espaco.xs,
  },
  pilula: {
    borderRadius: raios.full,
  },
  expansivel: {
    flex: 1,
  },
});

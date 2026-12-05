import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { colors, espaco, opacidade, raios } from '@/theme';

type Propriedades = {
  children: ReactNode;
  onPress?: () => void;
  selecionado?: boolean;
};

export function Card({ children, onPress, selecionado = false }: Propriedades) {
  const estilo = [estilos.card, selecionado ? estilos.selecionado : null];
  if (!onPress) {
    return <View style={estilo}>{children}</View>;
  }
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [estilo, pressed ? { opacity: opacidade.pressionado } : null]}
    >
      {children}
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  card: {
    backgroundColor: colors.superficie,
    borderColor: colors.borda,
    borderWidth: 2,
    borderRadius: raios.lg,
    padding: espaco.md,
    gap: espaco.sm,
  },
  selecionado: {
    borderColor: colors.destaque,
    backgroundColor: colors.superficieAlt,
  },
});

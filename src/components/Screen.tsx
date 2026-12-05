import type { ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, espaco, layout } from '@/theme';
import { AppText } from './AppText';

type Propriedades = {
  children: ReactNode;
  titulo?: string;
  voltar?: boolean;
  rolar?: boolean;
  centralizar?: boolean;
  rodape?: ReactNode;
};

export function Screen({
  children,
  titulo,
  voltar = false,
  rolar = true,
  centralizar = false,
  rodape,
}: Propriedades) {
  const miolo = (
    <View style={[estilos.miolo, centralizar ? estilos.centro : null]}>{children}</View>
  );
  const corpo = rolar ? (
    <ScrollView
      style={estilos.flex}
      contentContainerStyle={estilos.conteudo}
      keyboardShouldPersistTaps="handled"
    >
      {miolo}
    </ScrollView>
  ) : (
    <View style={[estilos.flex, estilos.conteudo]}>{miolo}</View>
  );

  return (
    <SafeAreaView style={estilos.tela} edges={['top', 'bottom']}>
      {voltar || titulo ? (
        <View style={estilos.topo}>
          {voltar ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Voltar"
              hitSlop={espaco.sm}
              onPress={() => router.back()}
            >
              <AppText cor="destaque">Voltar</AppText>
            </Pressable>
          ) : null}
          {titulo ? <AppText variante="titulo">{titulo}</AppText> : null}
        </View>
      ) : null}
      <KeyboardAvoidingView
        style={estilos.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {corpo}
        {rodape ? <View style={estilos.rodape}>{rodape}</View> : null}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: colors.fundo,
  },
  flex: {
    flex: 1,
  },
  topo: {
    paddingHorizontal: espaco.lg,
    paddingTop: espaco.sm,
    gap: espaco.xs,
  },
  conteudo: {
    flexGrow: 1,
    paddingHorizontal: espaco.lg,
    paddingTop: espaco.sm,
    paddingBottom: espaco.lg,
  },
  miolo: {
    flexGrow: 1,
    width: '100%',
    maxWidth: layout.larguraMaxima,
    alignSelf: 'center',
    gap: espaco.md,
  },
  centro: {
    justifyContent: 'center',
  },
  rodape: {
    paddingHorizontal: espaco.lg,
    paddingBottom: espaco.md,
    paddingTop: espaco.sm,
    gap: espaco.sm,
    borderTopWidth: 2,
    borderTopColor: colors.borda,
    backgroundColor: colors.fundo,
  },
});

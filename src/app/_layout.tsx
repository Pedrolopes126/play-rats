import 'react-native-gesture-handler';

import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import * as SystemUI from 'expo-system-ui';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ToastProvider } from '@/components';
import { useJogadoresStore } from '@/store/jogadores';
import { usePreferenciasStore } from '@/store/preferencias';
import { colors } from '@/theme';

SplashScreen.preventAutoHideAsync().catch(() => undefined);

export default function LayoutRaiz() {
  const [pronto, setPronto] = useState(false);

  useEffect(() => {
    let ativo = true;
    void (async () => {
      try {
        await SystemUI.setBackgroundColorAsync(colors.fundo);
      } catch {
        // A tela usa a cor do tema mesmo se a API nativa falhar.
      }
      await Promise.all([
        useJogadoresStore.getState().hidratar(),
        usePreferenciasStore.getState().hidratar(),
      ]);
      if (!ativo) return;
      setPronto(true);
      try {
        await SplashScreen.hideAsync();
      } catch {
        // Sem splash nativa o app segue.
      }
    })();
    return () => {
      ativo = false;
    };
  }, []);

  return (
    <SafeAreaProvider>
      <ToastProvider>
        <StatusBar style="light" />
        <View style={estilos.fundo}>
          {pronto ? (
            <Stack
              screenOptions={{
                headerShown: false,
                contentStyle: { backgroundColor: colors.fundo },
                animation: 'slide_from_right',
              }}
            />
          ) : null}
        </View>
      </ToastProvider>
    </SafeAreaProvider>
  );
}

const estilos = StyleSheet.create({
  fundo: {
    flex: 1,
    backgroundColor: colors.fundo,
  },
});

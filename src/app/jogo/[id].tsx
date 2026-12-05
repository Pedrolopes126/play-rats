import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { AppText, Screen } from '@/components';
import { buscarJogo } from '@/games/registry';
import { colors } from '@/theme';

export default function PaginaJogo() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const jogoId = typeof id === 'string' ? id : '';
  const jogo = buscarJogo(jogoId);
  const [sessao, setSessao] = useState<string | null>(null);

  if (jogo && sessao !== jogo.id) {
    jogo.reiniciar();
    setSessao(jogo.id);
  }

  if (!jogo) {
    return (
      <Screen titulo="Jogo" voltar>
        <AppText>Esse jogo não está na central.</AppText>
      </Screen>
    );
  }

  if (sessao !== jogo.id) {
    return <View style={estilos.espera} />;
  }

  const Pagina = jogo.Tela;
  return <Pagina />;
}

const estilos = StyleSheet.create({
  espera: {
    flex: 1,
    backgroundColor: colors.fundo,
  },
});

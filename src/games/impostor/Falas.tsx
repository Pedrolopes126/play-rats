import { StyleSheet, View } from 'react-native';
import { AppButton, AppText, Card, Screen } from '@/components';
import { espaco } from '@/theme';
import { montarOrdemFala, rotuloSentido } from './logic';
import { useImpostorStore } from './store';

export function Falas() {
  const jogadores = useImpostorStore((estado) => estado.jogadores);
  const indiceInicial = useImpostorStore((estado) => estado.indiceInicial);
  const sentido = useImpostorStore((estado) => estado.sentido);
  const rodada = useImpostorStore((estado) => estado.rodadaFalas);
  const pular = useImpostorStore((estado) => estado.pular);
  const abrirVotacao = useImpostorStore((estado) => estado.abrirVotacao);

  const nomes = jogadores.map((jogador) => jogador.nome);
  const ordem = montarOrdemFala(nomes, indiceInicial, sentido);
  const primeiro = ordem[0] ?? 'Alguém';

  return (
    <Screen
      titulo="Falas"
      voltar
      rodape={
        <View style={estilos.botoes}>
          <AppButton expansivel titulo="Pular" variante="fantasma" onPress={pular} />
          <AppButton expansivel titulo="Votar" onPress={abrirVotacao} />
        </View>
      }
    >
      <AppText variante="legenda">Rodada de falas {rodada}</AppText>
      <Card>
        <AppText variante="legenda">Quem começa</AppText>
        <AppText variante="titulo">{primeiro}</AppText>
        <AppText variante="legenda">Sentido</AppText>
        <AppText variante="titulo">{rotuloSentido(sentido)}</AppText>
      </Card>
      <Card>
        <AppText variante="legenda">Ordem da roda</AppText>
        <AppText>{ordem.join(' → ')}</AppText>
      </Card>
      <AppText>
        Não tem timer. Conversem o quanto quiserem. Pular abre outra rodada de falas, com a mesma
        ordem. Votar começa a votação secreta.
      </AppText>
    </Screen>
  );
}

const estilos = StyleSheet.create({
  botoes: {
    flexDirection: 'row',
    gap: espaco.sm,
  },
});

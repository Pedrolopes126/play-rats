import { router } from 'expo-router';
import { AppButton, AppText, Card, Screen } from '@/components';
import { VITORIAS_DA_SERIE, useVelhaStore } from './store';

export function Resultado() {
  const nomeX = useVelhaStore((estado) => estado.nomeX);
  const nomeO = useVelhaStore((estado) => estado.nomeO);
  const pontosX = useVelhaStore((estado) => estado.pontosX);
  const pontosO = useVelhaStore((estado) => estado.pontosO);
  const revanche = useVelhaStore((estado) => estado.revanche);
  const trocar = useVelhaStore((estado) => estado.trocarJogadores);

  const xGanhou = pontosX >= VITORIAS_DA_SERIE;
  const nome = xGanhou ? nomeX : nomeO;
  const meus = xGanhou ? pontosX : pontosO;
  const deles = xGanhou ? pontosO : pontosX;

  return (
    <Screen titulo="Série" voltar centralizar>
      <AppText variante="titulo" centro cor="destaque">
        {`${nome} levou`}
      </AppText>
      <Card>
        <AppText centro variante="display">
          {`${meus} a ${deles}`}
        </AppText>
        <AppText centro variante="legenda">
          {`${nomeX} (X) ${pontosX} · ${nomeO} (O) ${pontosO}`}
        </AppText>
      </Card>
      <AppButton titulo="Revanche" onPress={revanche} />
      <AppButton titulo="Trocar jogadores" variante="secundario" onPress={trocar} />
      <AppButton
        titulo="Voltar ao início"
        variante="fantasma"
        onPress={() => router.replace('/')}
      />
    </Screen>
  );
}

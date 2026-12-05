import { router } from 'expo-router';
import { AppButton, AppText, Card, Screen, useToast } from '@/components';
import { useImpostorStore } from './store';

export function Resultado() {
  const { mostrar } = useToast();
  const resultado = useImpostorStore((estado) => estado.resultado);
  const palavra = useImpostorStore((estado) => estado.palavra);
  const dica = useImpostorStore((estado) => estado.dica);
  const impostorId = useImpostorStore((estado) => estado.impostorId);
  const jogadores = useImpostorStore((estado) => estado.jogadores);
  const jogarDeNovo = useImpostorStore((estado) => estado.jogarDeNovo);

  if (!resultado || !palavra || !impostorId) return null;
  const impostor = jogadores.find((jogador) => jogador.id === impostorId);
  const jogadoresVenceram = resultado === 'jogadores';

  return (
    <Screen titulo="Resultado" voltar centralizar>
      <AppText variante="titulo" centro cor={jogadoresVenceram ? 'jogadores' : 'impostor'}>
        {jogadoresVenceram ? 'Os jogadores venceram' : 'O impostor venceu'}
      </AppText>
      <Card>
        <AppText variante="legenda">A palavra era</AppText>
        <AppText variante="palavra" linhas={2} ajusta>
          {palavra.palavra}
        </AppText>
        <AppText variante="legenda">O impostor era</AppText>
        <AppText variante="titulo">{impostor?.nome ?? 'Alguém'}</AppText>
        {dica ? <AppText variante="legenda">{`Dica que o impostor viu: ${dica}`}</AppText> : null}
      </Card>
      <AppButton
        titulo="Jogar de novo"
        onPress={() => {
          if (!jogarDeNovo()) mostrar('Não deu para sortear outra palavra.');
        }}
      />
      <AppButton
        titulo="Voltar ao início"
        variante="fantasma"
        onPress={() => router.replace('/')}
      />
    </Screen>
  );
}

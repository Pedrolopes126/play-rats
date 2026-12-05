import { AppButton, AppText, Screen } from '@/components';
import { useImpostorStore } from './store';

export function Empate() {
  const continuar = useImpostorStore((estado) => estado.continuarDepoisDoEmpate);

  return (
    <Screen titulo="Votação" voltar centralizar rolar={false}>
      <AppText variante="titulo" centro>
        Empate na votação
      </AppText>
      <AppText centro>
        Ninguém ficou sozinho na frente. Façam mais uma rodada de falas e votem de novo.
      </AppText>
      <AppButton titulo="Nova rodada de falas" onPress={continuar} />
    </Screen>
  );
}

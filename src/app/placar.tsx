import { AppButton, AppText, Card, Screen } from '@/components';
import { horaDaEntrada, useSessaoStore } from '@/store/sessao';

export default function Placar() {
  const entradas = useSessaoStore((estado) => estado.entradas);
  const limpar = useSessaoStore((estado) => estado.limpar);

  return (
    <Screen titulo="Placar da sessão" voltar>
      <AppText variante="legenda">
        Vale só enquanto o app está aberto. Jogadores e o modo leve/adulto ficam salvos.
      </AppText>
      {entradas.length === 0 ? (
        <Card>
          <AppText>Nenhuma partida nesta sessão.</AppText>
        </Card>
      ) : (
        entradas.map((entrada) => (
          <Card key={entrada.id}>
            <AppText variante="legenda">{`${entrada.jogoNome} · ${horaDaEntrada(entrada.quando)}`}</AppText>
            <AppText>{entrada.resumo}</AppText>
          </Card>
        ))
      )}
      {entradas.length > 0 ? (
        <AppButton titulo="Limpar placar" variante="fantasma" onPress={limpar} />
      ) : null}
    </Screen>
  );
}

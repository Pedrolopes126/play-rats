import { AppButton, AppText, Screen } from '@/components';
import { useImpostorStore } from './store';

export function Votacao() {
  const jogadores = useImpostorStore((estado) => estado.jogadores);
  const votanteIndice = useImpostorStore((estado) => estado.votanteIndice);
  const totalVotos = useImpostorStore((estado) => estado.votos.length);
  const escolhendo = useImpostorStore((estado) => estado.escolhendo);
  const fechada = useImpostorStore((estado) => estado.votacaoFechada);
  const abrirCedula = useImpostorStore((estado) => estado.abrirCedula);
  const votar = useImpostorStore((estado) => estado.votar);
  const apurar = useImpostorStore((estado) => estado.apurar);

  const total = jogadores.length;
  const contador = `${totalVotos} de ${total} votos`;
  const votante = jogadores[votanteIndice];

  if (fechada) {
    return (
      <Screen titulo="Votação" voltar centralizar rolar={false}>
        <AppText variante="display" centro>
          {contador}
        </AppText>
        <AppText centro>Todo mundo já votou. Juntem o grupo para ver a apuração.</AppText>
        <AppButton titulo="Revelar apuração" onPress={apurar} />
      </Screen>
    );
  }

  if (!votante) return null;

  if (!escolhendo) {
    return (
      <Screen titulo="Votação" voltar centralizar rolar={false}>
        <AppText variante="display" centro>
          {contador}
        </AppText>
        <AppText variante="titulo" centro>{`Passe para ${votante.nome}`}</AppText>
        <AppText centro>A cédula é secreta. Só essa pessoa olha.</AppText>
        <AppButton titulo="Estou com o celular" onPress={abrirCedula} />
      </Screen>
    );
  }

  const opcoes = jogadores.filter((jogador) => jogador.id !== votante.id);

  return (
    <Screen titulo="Votação" voltar>
      <AppText variante="legenda" centro>
        {contador}
      </AppText>
      <AppText variante="titulo" centro>
        Quem é o impostor?
      </AppText>
      <AppText
        centro
      >{`${votante.nome}, escolha uma pessoa. O voto some da tela em seguida.`}</AppText>
      {opcoes.map((opcao) => (
        <AppButton
          key={opcao.id}
          titulo={opcao.nome}
          variante="secundario"
          onPress={() => votar(opcao.id)}
        />
      ))}
    </Screen>
  );
}

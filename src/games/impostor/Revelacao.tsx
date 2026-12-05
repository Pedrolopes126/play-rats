import { AppButton, AppText, Screen } from '@/components';
import { useImpostorStore } from './store';

export function Revelacao() {
  const jogadores = useImpostorStore((estado) => estado.jogadores);
  const indice = useImpostorStore((estado) => estado.indiceRevelacao);
  const revelado = useImpostorStore((estado) => estado.revelado);
  const palavra = useImpostorStore((estado) => estado.palavra);
  const dica = useImpostorStore((estado) => estado.dica);
  const impostorId = useImpostorStore((estado) => estado.impostorId);
  const revelar = useImpostorStore((estado) => estado.revelar);
  const ocultar = useImpostorStore((estado) => estado.ocultar);

  const pessoa = jogadores[indice];
  if (!pessoa || !palavra || !dica) return null;
  const souImpostor = pessoa.id === impostorId;
  const ultimo = indice >= jogadores.length - 1;

  return (
    <Screen titulo="Revelação" voltar centralizar rolar={false}>
      <AppText variante="legenda" centro>
        {`${indice + 1} de ${jogadores.length}`}
      </AppText>
      <AppText variante="titulo" centro>{`Passe para ${pessoa.nome}`}</AppText>
      {revelado ? (
        souImpostor ? (
          <>
            <AppText variante="titulo" centro cor="impostor">
              Você é o impostor
            </AppText>
            <AppText variante="legenda" centro>
              Sua dica
            </AppText>
            <AppText variante="palavra" centro linhas={3} ajusta>
              {dica}
            </AppText>
          </>
        ) : (
          <>
            <AppText variante="legenda" centro>
              A palavra é
            </AppText>
            <AppText variante="palavra" centro linhas={2} ajusta>
              {palavra.palavra}
            </AppText>
          </>
        )
      ) : (
        <AppText centro>Toque em revelar só quando o celular estiver com essa pessoa.</AppText>
      )}
      <AppButton
        titulo={revelado ? (ultimo ? 'Ocultar e começar' : 'Ocultar e passar') : 'Revelar'}
        onPress={revelado ? ocultar : revelar}
      />
    </Screen>
  );
}

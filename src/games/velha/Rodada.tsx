import { Pressable, StyleSheet, View } from 'react-native';
import { AppButton, AppText, Card, Screen } from '@/components';
import { colors, espaco, layout, raios } from '@/theme';
import { useVelhaStore, VITORIAS_DA_SERIE } from './store';

export function Rodada() {
  const nomeX = useVelhaStore((estado) => estado.nomeX);
  const nomeO = useVelhaStore((estado) => estado.nomeO);
  const pontosX = useVelhaStore((estado) => estado.pontosX);
  const pontosO = useVelhaStore((estado) => estado.pontosO);
  const tabuleiro = useVelhaStore((estado) => estado.tabuleiro);
  const vez = useVelhaStore((estado) => estado.vez);
  const linha = useVelhaStore((estado) => estado.linhaVencedora);
  const encerrada = useVelhaStore((estado) => estado.partidaEncerrada);
  const motivo = useVelhaStore((estado) => estado.motivoFim);
  const serieFechada = useVelhaStore((estado) => estado.serieFechada);
  const marcar = useVelhaStore((estado) => estado.marcar);
  const avancar = useVelhaStore((estado) => estado.avancar);

  const nomeDaVez = vez === 'X' ? nomeX : nomeO;
  const tituloBotao = serieFechada
    ? 'Ver resultado'
    : motivo === 'empate'
      ? 'Repetir partida'
      : 'Próxima partida';

  return (
    <Screen titulo="Jogo da Velha" voltar>
      <AppText variante="legenda" centro>
        {`Melhor de 3 · primeiro a ${VITORIAS_DA_SERIE}`}
      </AppText>
      <View style={estilos.placar}>
        <View style={estilos.coluna}>
          <Card selecionado={vez === 'X' && !encerrada}>
            <AppText centro variante="legenda">
              X
            </AppText>
            <AppText centro variante="subtitulo" linhas={1}>
              {nomeX}
            </AppText>
            <AppText centro variante="display" cor="xis">
              {pontosX}
            </AppText>
          </Card>
        </View>
        <View style={estilos.coluna}>
          <Card selecionado={vez === 'O' && !encerrada}>
            <AppText centro variante="legenda">
              O
            </AppText>
            <AppText centro variante="subtitulo" linhas={1}>
              {nomeO}
            </AppText>
            <AppText centro variante="display" cor="bola">
              {pontosO}
            </AppText>
          </Card>
        </View>
      </View>

      <View style={estilos.grade}>
        {[0, 1, 2].map((fileira) => (
          <View key={fileira} style={estilos.fileira}>
            {[0, 1, 2].map((coluna) => {
              const indice = fileira * 3 + coluna;
              const marca = tabuleiro[indice] ?? null;
              const venceu = linha?.includes(indice) ?? false;
              return (
                <Pressable
                  key={indice}
                  accessibilityRole="button"
                  accessibilityLabel={marca ? `Casa ${marca}` : 'Casa vazia'}
                  disabled={encerrada || marca !== null}
                  onPress={() => marcar(indice)}
                  style={[
                    estilos.celula,
                    {
                      backgroundColor: venceu ? colors.vitoria : colors.superficie,
                      borderColor: venceu ? colors.vitoria : colors.borda,
                    },
                  ]}
                >
                  <AppText
                    variante="display"
                    centro
                    cor={venceu ? 'textoInvertido' : marca === 'X' ? 'xis' : 'bola'}
                  >
                    {marca ?? ''}
                  </AppText>
                </Pressable>
              );
            })}
          </View>
        ))}
      </View>

      {encerrada ? (
        <AppText centro variante="subtitulo">
          {motivo === 'empate'
            ? 'Deu velha. Empate não conta — a mesma pessoa começa de novo.'
            : `${vez === 'X' ? nomeX : nomeO} fez ponto.`}
        </AppText>
      ) : (
        <AppText centro>{`Vez de ${nomeDaVez} · ${vez}`}</AppText>
      )}
      {encerrada ? <AppButton titulo={tituloBotao} onPress={avancar} /> : null}
    </Screen>
  );
}

const estilos = StyleSheet.create({
  placar: {
    flexDirection: 'row',
    gap: espaco.sm,
  },
  coluna: {
    flex: 1,
  },
  grade: {
    width: '100%',
    maxWidth: layout.tabuleiro,
    alignSelf: 'center',
    aspectRatio: 1,
    gap: espaco.sm,
  },
  fileira: {
    flex: 1,
    flexDirection: 'row',
    gap: espaco.sm,
  },
  celula: {
    flex: 1,
    borderWidth: 2,
    borderRadius: raios.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

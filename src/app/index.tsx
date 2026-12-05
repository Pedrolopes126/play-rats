import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { AppButton, AppText, Card, Screen } from '@/components';
import { faixaElenco, jogos } from '@/games/registry';
import { useJogadoresStore } from '@/store/jogadores';
import { usePreferenciasStore } from '@/store/preferencias';
import { horaDaEntrada, useSessaoStore } from '@/store/sessao';
import { espaco } from '@/theme';

export default function Inicio() {
  const modo = usePreferenciasStore((estado) => estado.modo);
  const definirModo = usePreferenciasStore((estado) => estado.definirModo);
  const quantidade = useJogadoresStore((estado) => estado.jogadores.length);
  const entradas = useSessaoStore((estado) => estado.entradas);
  const limpar = useSessaoStore((estado) => estado.limpar);
  const recentes = entradas.slice(0, 3);

  return (
    <Screen>
      <AppText variante="display">Play Rats</AppText>
      <AppText variante="legenda">Jogos de passar o celular. Tudo neste aparelho.</AppText>

      <Card>
        <AppText variante="subtitulo">Modo do conteúdo</AppText>
        <View style={estilos.faixa}>
          <AppButton
            expansivel
            titulo="Leve"
            variante={modo === 'leve' ? 'primario' : 'fantasma'}
            onPress={() => definirModo('leve')}
          />
          <AppButton
            expansivel
            titulo="Adulto"
            variante={modo === 'adulto' ? 'primario' : 'fantasma'}
            onPress={() => definirModo('adulto')}
          />
        </View>
        <AppText variante="legenda">
          Fica salvo neste aparelho. O Impostor não usa esse modo: as palavras dele são sempre
          leves.
        </AppText>
      </Card>

      <Card onPress={() => router.push('/jogadores')}>
        <AppText variante="subtitulo">Jogadores</AppText>
        <AppText>
          {quantidade === 0 ? 'Ninguém cadastrado ainda.' : `${quantidade} na lista.`}
        </AppText>
        <AppText variante="legenda">Adicionar, tirar ou mudar a ordem da roda.</AppText>
      </Card>

      <AppText variante="titulo">Jogos</AppText>
      {jogos.map((jogo) => (
        <Card
          key={jogo.id}
          onPress={() => router.push({ pathname: '/jogo/[id]', params: { id: jogo.id } })}
        >
          <AppText variante="titulo">{`${jogo.emoji}  ${jogo.nome}`}</AppText>
          <AppText>{jogo.descricao}</AppText>
          <AppText variante="legenda">{faixaElenco(jogo)}</AppText>
          <AppText variante="legenda">{jogo.notaModo}</AppText>
        </Card>
      ))}

      <AppText variante="titulo">Placar da sessão</AppText>
      {recentes.length === 0 ? (
        <AppText variante="legenda">
          Nenhuma partida ainda. O placar zera quando o app fecha.
        </AppText>
      ) : (
        recentes.map((entrada) => (
          <Card key={entrada.id}>
            <AppText variante="legenda">{`${entrada.jogoNome} · ${horaDaEntrada(entrada.quando)}`}</AppText>
            <AppText>{entrada.resumo}</AppText>
          </Card>
        ))
      )}
      <View style={estilos.faixa}>
        <AppButton
          expansivel
          variante="fantasma"
          titulo="Ver placar"
          onPress={() => router.push('/placar')}
        />
        {entradas.length > 0 ? (
          <AppButton expansivel variante="fantasma" titulo="Limpar" onPress={limpar} />
        ) : null}
      </View>
    </Screen>
  );
}

const estilos = StyleSheet.create({
  faixa: {
    flexDirection: 'row',
    gap: espaco.sm,
  },
});

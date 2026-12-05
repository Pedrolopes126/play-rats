import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { PALAVRAS, categoriasDoNivel } from '@/content';
import { AppButton, AppText, Card, Screen, useToast } from '@/components';
import { useJogadoresStore } from '@/store/jogadores';
import { espaco } from '@/theme';
import { CATEGORIA_ALEATORIA, MIN_JOGADORES } from './logic';
import { useImpostorStore } from './store';

const CATEGORIAS = categoriasDoNivel(PALAVRAS, 'leve');

export function Setup() {
  const { mostrar } = useToast();
  const cadastrados = useJogadoresStore((estado) => estado.jogadores);
  const ids = useImpostorStore((estado) => estado.idsSelecionados);
  const categoria = useImpostorStore((estado) => estado.categoria);
  const alternar = useImpostorStore((estado) => estado.alternarJogador);
  const definirSelecao = useImpostorStore((estado) => estado.definirSelecao);
  const definirCategoria = useImpostorStore((estado) => estado.definirCategoria);
  const comecar = useImpostorStore((estado) => estado.comecar);

  const selecionados = cadastrados.filter((jogador) => ids.includes(jogador.id));

  const iniciar = () => {
    const erro = comecar(selecionados);
    if (erro) mostrar(erro);
  };

  return (
    <Screen titulo="Impostor" voltar>
      <AppText>
        Um de vocês não vê a palavra. Passem o celular, conversem e votem. Não tem timer.
      </AppText>
      <Card>
        <AppText variante="legenda">
          As palavras são sempre leves. O modo adulto do app não muda este jogo.
        </AppText>
      </Card>

      <AppText variante="subtitulo">Categoria</AppText>
      <View style={estilos.faixa}>
        <AppButton
          compacto
          formato="pilula"
          titulo="Aleatória"
          variante={categoria === CATEGORIA_ALEATORIA ? 'primario' : 'fantasma'}
          onPress={() => definirCategoria(CATEGORIA_ALEATORIA)}
        />
        {CATEGORIAS.map((nome) => (
          <AppButton
            key={nome}
            compacto
            formato="pilula"
            titulo={nome}
            variante={categoria === nome ? 'primario' : 'fantasma'}
            onPress={() => definirCategoria(nome)}
          />
        ))}
      </View>

      <AppText variante="subtitulo">Quem joga</AppText>
      <AppText variante="legenda">
        A ordem da lista é a roda. Mínimo de {MIN_JOGADORES}. Selecionados: {selecionados.length}.
      </AppText>
      {cadastrados.length < MIN_JOGADORES ? (
        <Card>
          <AppText>Cadastre pelo menos {MIN_JOGADORES} jogadores para começar.</AppText>
          <AppButton titulo="Cadastrar jogadores" onPress={() => router.push('/jogadores')} />
        </Card>
      ) : (
        <>
          <View style={estilos.faixa}>
            <AppButton
              compacto
              formato="pilula"
              variante="fantasma"
              titulo="Marcar todos"
              onPress={() => definirSelecao(cadastrados.map((jogador) => jogador.id))}
            />
            <AppButton
              compacto
              formato="pilula"
              variante="fantasma"
              titulo="Limpar"
              onPress={() => definirSelecao([])}
            />
            <AppButton
              compacto
              formato="pilula"
              variante="fantasma"
              titulo="Editar lista"
              onPress={() => router.push('/jogadores')}
            />
          </View>
          {cadastrados.map((jogador) => {
            const marcado = ids.includes(jogador.id);
            return (
              <Card key={jogador.id} selecionado={marcado} onPress={() => alternar(jogador.id)}>
                <AppText variante="subtitulo">{jogador.nome}</AppText>
                <AppText variante="legenda" cor={marcado ? 'destaque' : 'textoMuted'}>
                  {marcado ? 'Na rodada' : 'De fora'}
                </AppText>
              </Card>
            );
          })}
        </>
      )}

      {selecionados.length < MIN_JOGADORES ? (
        <AppText cor="perigo">Faltam jogadores para começar.</AppText>
      ) : null}
      <AppButton
        titulo="Começar"
        onPress={iniciar}
        desabilitado={selecionados.length < MIN_JOGADORES}
      />
    </Screen>
  );
}

const estilos = StyleSheet.create({
  faixa: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: espaco.sm,
  },
});

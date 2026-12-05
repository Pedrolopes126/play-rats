import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppButton, AppText, CampoTexto, Card, Screen, useToast } from '@/components';
import { LIMITE_JOGADORES } from '@/lib/nomes';
import { useJogadoresStore } from '@/store/jogadores';
import { espaco } from '@/theme';

export default function Jogadores() {
  const { mostrar } = useToast();
  const jogadores = useJogadoresStore((estado) => estado.jogadores);
  const adicionar = useJogadoresStore((estado) => estado.adicionar);
  const remover = useJogadoresStore((estado) => estado.remover);
  const mover = useJogadoresStore((estado) => estado.mover);
  const [nome, setNome] = useState('');

  const salvar = () => {
    const erro = adicionar(nome);
    if (erro) {
      mostrar(erro);
      return;
    }
    setNome('');
    mostrar('Jogador na lista.');
  };

  return (
    <Screen
      titulo="Jogadores"
      voltar
      rodape={
        <View style={estilos.rodape}>
          <View style={estilos.campo}>
            <CampoTexto
              valor={nome}
              aoMudar={setNome}
              placeholder="Nome do jogador"
              onSubmit={salvar}
            />
          </View>
          <AppButton titulo="Adicionar" onPress={salvar} />
        </View>
      }
    >
      <AppText>
        A ordem daqui é a roda do Impostor. O jogo pede pelo menos 3 nomes. Cabem {LIMITE_JOGADORES}
        .
      </AppText>
      {jogadores.length === 0 ? (
        <Card>
          <AppText>A lista está vazia. Adiciona a galera aí embaixo.</AppText>
        </Card>
      ) : (
        jogadores.map((jogador, indice) => (
          <Card key={jogador.id}>
            <AppText variante="subtitulo">{`${indice + 1}. ${jogador.nome}`}</AppText>
            <View style={estilos.acoes}>
              <AppButton
                compacto
                formato="pilula"
                variante="fantasma"
                titulo="Subir"
                desabilitado={indice === 0}
                onPress={() => mover(jogador.id, -1)}
              />
              <AppButton
                compacto
                formato="pilula"
                variante="fantasma"
                titulo="Descer"
                desabilitado={indice === jogadores.length - 1}
                onPress={() => mover(jogador.id, 1)}
              />
              <AppButton
                compacto
                formato="pilula"
                variante="perigo"
                titulo="Remover"
                onPress={() => remover(jogador.id)}
              />
            </View>
          </Card>
        ))
      )}
    </Screen>
  );
}

const estilos = StyleSheet.create({
  acoes: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: espaco.sm,
  },
  rodape: {
    gap: espaco.sm,
  },
  campo: {
    width: '100%',
  },
});

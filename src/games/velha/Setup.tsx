import { StyleSheet, View } from 'react-native';
import { AppButton, AppText, CampoTexto, Screen, useToast } from '@/components';
import { useJogadoresStore } from '@/store/jogadores';
import { espaco } from '@/theme';
import { useVelhaStore } from './store';

export function Setup() {
  const { mostrar } = useToast();
  const cadastrados = useJogadoresStore((estado) => estado.jogadores);
  const nomeX = useVelhaStore((estado) => estado.nomeX);
  const nomeO = useVelhaStore((estado) => estado.nomeO);
  const definirNomeX = useVelhaStore((estado) => estado.definirNomeX);
  const definirNomeO = useVelhaStore((estado) => estado.definirNomeO);
  const comecar = useVelhaStore((estado) => estado.comecar);

  const escolher = (lado: 'X' | 'O', nome: string) => {
    const outro = lado === 'X' ? nomeO : nomeX;
    if (outro.trim().toLocaleLowerCase('pt-BR') === nome.toLocaleLowerCase('pt-BR')) {
      mostrar('Esse nome já está no outro lado.');
      return;
    }
    if (lado === 'X') definirNomeX(nome);
    else definirNomeO(nome);
  };

  return (
    <Screen titulo="Jogo da Velha" voltar>
      <AppText>
        Dois jogadores, X e O. Melhor de 3: quem fizer 2 vitórias leva. Empate não conta.
      </AppText>
      <CampoTexto
        rotulo="Jogador X"
        valor={nomeX}
        aoMudar={definirNomeX}
        placeholder="Nome ou apelido"
      />
      {cadastrados.length > 0 ? (
        <View style={estilos.faixa}>
          {cadastrados.map((jogador) => (
            <AppButton
              key={`x-${jogador.id}`}
              compacto
              formato="pilula"
              variante="fantasma"
              titulo={jogador.nome}
              onPress={() => escolher('X', jogador.nome)}
            />
          ))}
        </View>
      ) : (
        <AppText variante="legenda">Sem lista salva: digite os dois nomes aqui mesmo.</AppText>
      )}
      <CampoTexto
        rotulo="Jogador O"
        valor={nomeO}
        aoMudar={definirNomeO}
        placeholder="Nome ou apelido"
      />
      {cadastrados.length > 0 ? (
        <View style={estilos.faixa}>
          {cadastrados.map((jogador) => (
            <AppButton
              key={`o-${jogador.id}`}
              compacto
              formato="pilula"
              variante="fantasma"
              titulo={jogador.nome}
              onPress={() => escolher('O', jogador.nome)}
            />
          ))}
        </View>
      ) : null}
      <AppButton
        titulo="Começar"
        onPress={() => {
          const erro = comecar();
          if (erro) mostrar(erro);
        }}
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

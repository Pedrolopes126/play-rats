import { StyleSheet, TextInput, View } from 'react-native';
import { TAMANHO_MAXIMO_NOME } from '@/lib/nomes';
import { colors, espaco, raios, tamanhos, toque } from '@/theme';
import { AppText } from './AppText';

type Propriedades = {
  valor: string;
  aoMudar: (valor: string) => void;
  placeholder: string;
  rotulo?: string;
  onSubmit?: () => void;
};

export function CampoTexto({ valor, aoMudar, placeholder, rotulo, onSubmit }: Propriedades) {
  return (
    <View style={estilos.caixa}>
      {rotulo ? <AppText variante="legenda">{rotulo}</AppText> : null}
      <TextInput
        value={valor}
        onChangeText={aoMudar}
        placeholder={placeholder}
        placeholderTextColor={colors.textoMuted}
        selectionColor={colors.primaria}
        autoCapitalize="words"
        autoCorrect={false}
        maxLength={TAMANHO_MAXIMO_NOME}
        returnKeyType="done"
        onSubmitEditing={onSubmit}
        style={estilos.campo}
      />
    </View>
  );
}

const estilos = StyleSheet.create({
  caixa: {
    gap: espaco.xs,
  },
  campo: {
    minHeight: toque.minimo,
    borderWidth: 2,
    borderColor: colors.borda,
    borderRadius: raios.md,
    backgroundColor: colors.input,
    color: colors.texto,
    fontSize: tamanhos.md,
    paddingHorizontal: espaco.md,
  },
});

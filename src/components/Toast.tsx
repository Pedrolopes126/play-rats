import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { criarId } from '@/lib/id';
import { colors, espaco, raios } from '@/theme';
import { AppText } from './AppText';

type ToastApi = {
  mostrar: (mensagem: string) => void;
};

const ToastContext = createContext<ToastApi | null>(null);

type Item = {
  id: string;
  mensagem: string;
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [itens, setItens] = useState<Item[]>([]);
  const insets = useSafeAreaInsets();

  const mostrar = useCallback((mensagem: string) => {
    const item = { id: criarId(), mensagem };
    setItens((atual) => [...atual, item].slice(-3));
  }, []);

  const fechar = (id: string) => {
    setItens((atual) => atual.filter((item) => item.id !== id));
  };

  return (
    <ToastContext.Provider value={{ mostrar }}>
      {children}
      <View pointerEvents="box-none" style={[estilos.pilha, { top: insets.top + espaco.sm }]}>
        {itens.map((item) => (
          <Pressable
            key={item.id}
            accessibilityRole="button"
            accessibilityLabel={item.mensagem}
            onPress={() => fechar(item.id)}
            style={estilos.item}
          >
            <AppText>{item.mensagem}</AppText>
            <AppText variante="legenda">Toque para fechar</AppText>
          </Pressable>
        ))}
      </View>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastApi {
  const contexto = useContext(ToastContext);
  if (!contexto) {
    throw new Error('useToast precisa do ToastProvider.');
  }
  return contexto;
}

const estilos = StyleSheet.create({
  pilha: {
    position: 'absolute',
    left: espaco.lg,
    right: espaco.lg,
    gap: espaco.sm,
    zIndex: 20,
  },
  item: {
    backgroundColor: colors.toast,
    borderColor: colors.destaque,
    borderWidth: 2,
    borderRadius: raios.md,
    padding: espaco.md,
    gap: espaco.xs,
  },
});

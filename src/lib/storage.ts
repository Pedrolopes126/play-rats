import AsyncStorage from '@react-native-async-storage/async-storage';

export async function lerJson(chave: string): Promise<unknown> {
  try {
    const bruto = await AsyncStorage.getItem(chave);
    if (!bruto) return null;
    return JSON.parse(bruto) as unknown;
  } catch {
    return null;
  }
}

export async function gravarJson(chave: string, valor: unknown): Promise<void> {
  try {
    await AsyncStorage.setItem(chave, JSON.stringify(valor));
  } catch {
    // A sessão segue na memória se o aparelho recusar gravar.
  }
}

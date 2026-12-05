export type ModoConteudo = 'leve' | 'adulto';

export type Palavra = {
  categoria: string;
  nivel: ModoConteudo;
  palavra: string;
  dicas: string[];
};

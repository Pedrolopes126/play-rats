# Play Rats

Central de jogos para jogar com amigos **no mesmo celular**: passa o aparelho, sem internet e sem pressa. Os textos da interface estão em português do Brasil.

Expo SDK **58** (compatível com o Expo Go da loja). Não usa módulos nativos fora do que o Expo Go já traz.

## Como rodar

Precisa de Node.js 20 ou superior.

```bash
git clone https://github.com/Pedrolopes126/play-rats.git
cd play-rats
npm install
npx expo start
```

No Android, abra o **Expo Go** (SDK 58) e escaneie o QR code do terminal. Celular e computador na mesma rede Wi-Fi. Se o QR não conectar, pare o servidor e tente `npx expo start --tunnel`.

## Como trocar as cores

Tudo que é cor, fonte e espaçamento mora em dois arquivos:

- `src/theme/colors.ts` — paleta
- `src/theme/index.ts` — fontes, tamanhos e espaçamentos

As telas importam de `@/theme`. Se mudar a cor `fundo`, copie o mesmo hex para o `app.json`:

- `plugins` → `expo-splash-screen` → `backgroundColor`
- `android` → `adaptiveIcon` → `backgroundColor`

A splash nativa não lê o arquivo do tema.

## Como adicionar palavras

Edite `src/content/palavras.json`. Cada item tem esta forma:

```json
{ "categoria": "Lugares", "nivel": "leve", "palavra": "Praia", "dicas": ["Verão", "Férias"] }
```

- `nivel` é `"leve"` ou `"adulto"`.
- `dicas` tem 2 ou 3 frases que ajudam sem dizer a palavra.
- Uma categoria nova aparece sozinha na escolha do Impostor.

O Impostor **só sorteia palavras leves**. O modo adulto da tela inicial fica salvo para jogos futuros e não muda o Impostor.

## Como adicionar um jogo

Cada jogo é uma pasta em `src/games/<id>` com a mesma interface (`src/games/types.ts`):

- ficha (`id`, nome, descrição, mínimo de jogadores, se usa o modo adulto)
- `Setup`, `Rodada`, `Resultado` e `Tela` (a tela alterna as três)
- `reiniciar`, para limpar a partida quando alguém abre o jogo

Registre o objeto em `src/games/registry.ts`. A rota `/jogo/[id]` já abre qualquer jogo da lista — não precisa criar outra tela de navegação.

O estado da partida fica em Zustand, dentro da pasta do jogo. Jogadores e o modo leve/adulto ficam no AsyncStorage (`src/store`). O placar é só da sessão: zera quando o app fecha.

## Como gerar o APK

O perfil `preview` do `eas.json` gera um APK Android. É preciso estar logado na Expo. Este repositório não dispara o build sozinho.

```bash
npx eas-cli login
npx eas-cli init
eas build -p android --profile preview
```

`eas-cli init` só é necessário na primeira vez, para vincular o projeto à sua conta. Os outros perfis são `development` (cliente de desenvolvimento) e `production`.

## Scripts

| Comando             | O que faz                                       |
| ------------------- | ----------------------------------------------- |
| `npm start`         | Sobe o Expo                                     |
| `npm run lint`      | ESLint                                          |
| `npm run format`    | Prettier                                        |
| `npm test`          | Testes da lógica do Impostor e do Jogo da Velha |
| `npm run typecheck` | `tsc --noEmit`                                  |

## Estrutura

```text
src/app          rotas (Expo Router)
src/components   AppButton, AppText, Screen, Card, Toast
src/theme        cores, fontes e espaçamentos
src/games        impostor, velha e o registry
src/store        jogadores, preferências e placar da sessão
src/content      palavras em JSON
```

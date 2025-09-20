# Lista Tarefas Plus - Skeleton (React Native + Expo)

Este é um esqueleto mínimo em **JavaScript** para o projeto *Lista Tarefas Plus*, preparado para você usar como base e ir acrescentando as funcionalidades do CP4.

## O que inclui
- Expo + React Native (estrutura mínima)
- React Navigation (Stack)
- Firebase (SDK web, compat imports) - arquivo de configuração com placeholders
- ThemeContext e AuthContext (esqueleto)
- Telas: Login, Lista de Tarefas, Adicionar/Editar Tarefa
- i18n (i18n-js) com `pt` e `en` prontos
- Dependências listadas no `package.json`

## Como usar (passo a passo)
1. Instale o Expo CLI (se ainda não tiver):
   ```bash
   npm install -g expo-cli
   # ou use npx: npx expo-cli --version
   ```
2. Extraia este ZIP e entre na pasta do projeto:
   ```bash
   cd lista-tarefas-plus-skeleton
   ```
3. Instale dependências:
   ```bash
   npm install
   ```
4. Substitua o conteúdo de `src/services/firebase.js` pelas credenciais do seu projeto Firebase (veja o arquivo, tem comentários).
5. Rode o app:
   ```bash
   expo start
   ```
6. Teste no emulador ou no seu celular com o Expo Go.

> Observação: Este esqueleto usa `firebase` (SDK web compat) para simplificar a integração dentro do Expo. Se preferir usar `@react-native-firebase/*` (módulos nativos), há mudanças de configuração necessárias.

## Próximo passo
Me diga qual funcionalidade deseja que eu implemente primeiro (ex.: Autenticação com Google, Firestore + CRUD, tema com persistência, i18n troca dinâmica, notificações ou integração com TanStack Query). Eu forneço o código detalhado para cada parte que você pode colar nos arquivos deste projeto.

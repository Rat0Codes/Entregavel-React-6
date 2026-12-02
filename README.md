# Entregável 6 — Buscador de Pokémon com API

Aplicação React que consulta a [PokeAPI](https://pokeapi.co/) e exibe informações de um Pokémon em um card responsivo com Tailwind CSS.

## Como executar

```bash
npm install
npm run dev
```

Para validar a versão de produção: `npm run build`.

## O que foi implementado

- **Parte 1 — Async/await:** a função `buscarPokemon` usa `async/await` e é chamada dentro de um `useEffect` para carregar o Pikachu inicialmente.
- **Parte 2 — Estados da busca:** formulário com `useState` e estados de `loading`, `error` e `success`. Os dados aparecem em um card com Tailwind.
- **Parte 3 — Não encontrado:** respostas 404 são identificadas usando `response.ok` e exibem uma mensagem amigável com botão para limpar a busca.

## Reflexão

### Por que o useEffect é o local ideal para chamadas de API?

Buscar dados é um efeito colateral, porque depende de algo externo ao cálculo da interface. O `useEffect` roda depois da renderização do componente e evita que a chamada aconteça durante cada renderização. Com o array `[]`, a busca inicial acontece uma vez quando o componente é montado.

### Como try/catch e response.ok ajudam nos erros?

O `try/catch` captura erros de rede, como falta de internet ou falha na requisição. Já o `fetch` não considera respostas HTTP como 404 um erro automaticamente. Por isso verificamos `response.ok`: quando é `false`, lançamos um erro próprio e conseguimos mostrar uma mensagem adequada para o usuário.

## Link do GitHub

Será adicionado manualmente após a criação do repositório.

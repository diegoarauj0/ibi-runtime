<div align="center">

# Ibi Runtime

Uma linguagem de script interpretada, escrita em TypeScript, que roda no terminal e no navegador.

![GitHub repo size](https://img.shields.io/github/repo-size/diegoarauj0/ibi-runtime?style=for-the-badge)
![GitHub License](https://img.shields.io/github/license/diegoarauj0/ibi-runtime?style=for-the-badge)
![npm](https://img.shields.io/npm/v/@diegoarauj0/ibi-runtime?style=for-the-badge)

![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Deno](https://img.shields.io/badge/Deno-000000?style=for-the-badge&logo=deno&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=nodedotjs&logoColor=white)
![esbuild](https://img.shields.io/badge/esbuild-FFCF00?style=for-the-badge&logo=esbuild&logoColor=black)

</div>

## Visão geral

Ibi é uma linguagem de script interpretada, com runtime escrito em TypeScript.

O runtime transforma o código em tokens, converte os tokens em uma árvore sintática (`ASTNode`) e interpreta essa árvore.

> **Status:** `0.1.0` — beta.

## Funcionalidades

- Variáveis com `var` e reatribuição.
- Números, textos e booleanos.
- Operadores `+ - * /`, `==`, `<`, `>`, `<=` e `>=`.
- `if`, `while` e `print`, com escopo por bloco.
- Execução por linha de comando, como biblioteca ou no navegador.

## Tecnologias

- <img src="https://cdn.simpleicons.org/typescript" alt="TypeScript" height="15"/> **TypeScript**  
  Linguagem da implementação.

- <img src="https://cdn.simpleicons.org/deno" alt="Deno" height="15"/> **Deno**  
  Desenvolvimento e compilação dos binários.

- <img src="https://cdn.simpleicons.org/nodedotjs" alt="Node.js" height="15"/> **Node.js**  
  Ambiente suportado pelo pacote npm (18+).

- <img src="https://cdn.simpleicons.org/esbuild" alt="esbuild" height="15"/> **esbuild**  
  Geração dos bundles para navegador.

## Arquitetura

```mermaid
flowchart LR
    A[Código-fonte] --> B[Lexer]
    B -->|Tokens| C[Parser]
    C -->|ASTNode| D[Interpreter]
    D <--> E[Scope / Environment]
```

| Componente | Responsabilidade |
| --- | --- |
| **Lexer** | Transforma o texto em tokens, com linha e coluna. |
| **Parser** | Monta a árvore respeitando a precedência dos operadores. |
| **Interpreter** | Avalia expressões e executa instruções. |
| **Scope** | Encadeia os escopos e resolve variáveis. |
| **Environment** | Armazena as variáveis de um escopo. |

## A linguagem

```js
var total = 0;
var i = 1;

while (i <= 5) {
  total = total + i;
  i = i + 1;
}

if (total > 10) {
  print("total: " + total);
}
```

Saída:

```
total: 15
```

### Recursos

| Recurso | Sintaxe |
| --- | --- |
| Declaração de variável | `var nome = valor;` |
| Atribuição | `nome = valor;` |
| Saída | `print(valor);` |
| Condicional | `if (condição) { ... }` |
| Repetição | `while (condição) { ... }` |

Blocos de `if` e `while` criam um novo escopo. Variáveis declaradas dentro deles não existem fora, mas variáveis externas podem ser alteradas.

## Pré-requisitos

- **Deno**, para desenvolvimento; ou
- **Node.js 18+** e npm, para o build do pacote.

## Instalação

Pelo npm:

```bash
npm install -g @diegoarauj0/ibi-runtime
ibi programa.ibi
```

A partir do código-fonte:

```bash
git clone https://github.com/diegoarauj0/ibi-runtime.git
cd ibi-runtime
npm install
```

## Usando como biblioteca

```js
import { run } from "@diegoarauj0/ibi-runtime";

run('print("Olá, mundo");');
```

## Executando no navegador

O Ibi pode ser executado diretamente no navegador, sem precisar instalar Node.js, Deno ou configurar um bundler. Basta importar o runtime por uma CDN.

### Exemplo

Crie um arquivo `index.html`:

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Ibi Runtime</title>

  <script
    type="module"
    src="https://unpkg.com/@diegoarauj0/ibi-runtime@0.1.0/dist/ibi.esm.js">
  </script>
</head>
<body>
  <script type="text/ibi">
    print("Ola Mundo");
  </script>
</body>
</html>
```

Ao abrir a página, o runtime carrega e executa os scripts identificados com `type="text/ibi"`.

**Observação:** o runtime utiliza ES Modules e, por isso, precisa ser carregado com `type="module"`.

## Scripts disponíveis

### Deno

| Comando | Descrição |
| --- | --- |
| `deno task dev programa.ibi` | Executa um arquivo com `src/bin.ts`. |
| `deno task compile:linux` | Gera o binário Linux x86_64 em `deno-compile/ibi`. |
| `deno task compile:win` | Gera o binário Windows x86_64 em `deno-compile/ibi.exe`. |
| `deno task compile` | Gera os dois binários. |

### npm

```bash
npm install
npm run build
```

| Comando | Descrição |
| --- | --- |
| `npm run build:npm` | Compila o TypeScript. |
| `npm run build:web` | Gera `dist/ibi.min.js` (global `Ibi`) e `dist/ibi.esm.js`. |
| `npm run build` | Executa os dois builds. |

## Licença

Este projeto está sob a licença MIT. Consulte o arquivo [LICENSE](./LICENSE) para mais informações.

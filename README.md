# Ibi Runtime

## 📚 Visão geral

Ibi é uma linguagem de script interpretada, com runtime escrito em TypeScript.

O runtime transforma o código em tokens, converte os tokens em uma árvore sintática (`ASTNode`) e interpreta essa árvore.

> **Status:** `0.1.0` — beta.

## 🖥️ Tecnologias

| Tecnologia | Função |
| --- | --- |
| 🟦 **TypeScript** | Linguagem da implementação. |
| 🦕 **Deno** | Execução, testes e compilação dos binários. |
| 🟩 **Node.js 18+** | Ambiente suportado pelo pacote npm. |
| 📦 **esbuild** | Geração dos bundles para navegador. |

## 🏗️ Arquitetura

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

## ✍️ A linguagem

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
| Browser | Possibilidade de executar programas em ambientes de navegador. |

Blocos de `if` e `while` criam um novo escopo. Variáveis declaradas dentro deles não existem fora, mas variáveis externas podem ser alteradas.

## ✅ Pré-requisitos

- **Deno**, para desenvolvimento; ou
- **Node.js 18+** e npm, para o build do pacote.

## 🚀 Instalação

```bash
git clone <URL_DO_REPOSITORIO>
cd <NOME_DO_DIRETORIO>
```

## 🌐 Executando no navegador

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

## ▶️ Comandos

### 🦕 Deno

| Comando | Descrição |
| --- | --- |
| `deno task dev` | Executa `src/bin.ts`. |
| `deno task compile:linux` | Gera o binário Linux x86_64 em `deno-compile/ibi`. |
| `deno task compile:win` | Gera o binário Windows x86_64 em `deno-compile/ibi.exe`. |
| `deno task compile` | Gera os dois binários. |

### 📦 npm

```bash
npm install
npm run build
```

| Comando | Descrição |
| --- | --- |
| `npm run build:npm` | Compila o TypeScript. |
| `npm run build:web` | Gera `dist/ibi.min.js` (global `Ibi`) e `dist/ibi.esm.js`. |
| `npm run build` | Executa os dois builds. |

## 📄 Licença

Este projeto está sob a licença MIT. Consulte o arquivo [LICENSE](./LICENSE) para mais informações.

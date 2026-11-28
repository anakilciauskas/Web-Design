# JavaScript – Resumo

## O que é
- Linguagem de programação que atua principalmente no **lado do cliente (client side)**: roda direto no navegador.
- Torna as páginas mais **dinâmicas e interativas**.
- Usos: validação de formulários, alteração de estilos, inserção dinâmica de conteúdo, comunicação com o servidor, animações, manipulação do DOM.
- Referência: *developer.mozilla.org* (MDN).

## Como incluir no HTML
1. **Direto no HTML** com `<script>...</script>` (funções simples, sem arquivo externo).
2. **Arquivo externo** com `<script src="script.js"></script>` → **recomendado** em projetos maiores (organização e manutenção).
3. **Em atributos de evento**, como `onclick` e `onblur`.

## Variáveis
- Podem ser declaradas **em qualquer ponto** do script (não precisam estar no início).
- São **case sensitive**: `nome`, `Nome` e `NOME` são variáveis diferentes.
- `var`: escopo de **função** (acessível em toda a função, mesmo dentro de `if`/`for`/`while`; global se fora de função).
- `let`: escopo de **bloco** `{ }` → mais restrito e previsível.
- `const`: valor que não é reatribuído (usado nos exemplos para valores fixos).

```js
const nome = "João";
let idade = 20;
const estudante = true;

console.log(typeof nome);                         // "string"
console.log(`Olá, ${nome}! Você tem ${idade} anos.`);  // template string
```

## Tipos de dados
| Tipo | Exemplo / descrição |
|---|---|
| String | `"Olá"` |
| Number | `10`, `3.14` |
| Boolean | `true`, `false` |
| Undefined | valor não definido |
| Null | ausência intencional de valor |
| Object | `{ nome: "Ana", idade: 20 }` |
| Array | `[10, 20, 30]` |
| Symbol | identificador único |
| BigInt | inteiros muito grandes |

- `typeof` verifica o tipo de um valor. O JS identifica o tipo automaticamente.

## Operadores
| Categoria | Operadores |
|---|---|
| **Aritméticos** | `+` `-` `*` `/` `%` (resto) `**` (potência) `++` `--` |
| **Comparação** | `==` (valor, com conversão de tipo) · `===` (valor **e** tipo) · `!=` · `!==` · `>` `<` `>=` `<=` |
| **Lógicos** | `&&` (E) · `\|\|` (OU) · `!` (NÃO) |
| **Atribuição** | `=` `+=` `-=` `*=` `/=` `%=` |

```js
const media = (8 + 7) / 2;
console.log(media >= 7);   // true
```

## Condicionais
```js
const nota = 8;
if (nota >= 9) {
  console.log("Excelente");
} else if (nota >= 7) {
  console.log("Aprovado");
} else {
  console.log("Reprovado");
}

const resultado = nota >= 7 ? "Aprovado" : "Reprovado";   // operador ternário
```

## Estruturas de repetição
| Estrutura | Descrição |
|---|---|
| `for` | Quando se sabe/controla o número de repetições |
| `while` | Repete enquanto a condição for verdadeira |
| `do...while` | Executa **pelo menos uma vez**, depois verifica a condição |
| `break` | Interrompe a repetição imediatamente |
| `continue` | Pula a iteração atual e vai para a próxima |

```js
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) console.log(i);   // imprime os pares
}
```

## Funções
- Blocos de código que executam uma tarefa e podem **retornar** valor (`return`); recebem **parâmetros**.
- Evitam repetição e deixam o código modular, legível e fácil de manter.
```js
function somar(a, b) {          // declaração tradicional
  return a + b;
}
const multiplicar = (a, b) => a * b;   // arrow function
```

**Funções/métodos úteis**
- `console.log()` – mostra mensagens no console (depuração)
- `alert()` / `prompt()` / `confirm()` – interação básica com o usuário
- `document.getElementById()` / `document.querySelector()` – selecionam elementos
- `.addEventListener()` – adiciona eventos (clique, scroll, input...)
- `.innerHTML` / `.textContent` – alteram o conteúdo de elementos

## Arrays
- Armazenam vários valores em uma variável; acessados pelo **índice** (começa em 0).
```js
const notas = [7, 8, 5, 9, 10];
notas.length;                                  // quantidade
notas.forEach((nota, indice) => console.log(indice, nota));
const aprovados = notas.filter(nota => nota >= 7);   // novo array filtrado
```

## Objetos
- Agrupam dados relacionados em **propriedades** e comportamentos em **métodos**; `this` referencia o próprio objeto.
```js
const aluno = {
  nome: "Carlos",
  idade: 20,
  curso: "ADS",
  apresentar() {
    console.log(`Meu nome é ${this.nome} e curso ${this.curso}.`);
  }
};
aluno.nome;          // acesso à propriedade
aluno.apresentar();  // chamada do método
```

## DOM (Document Object Model)
- Representação **em árvore** da estrutura da página; permite ao JS alterar o conteúdo.
- **Virtual DOM** (usado no React): cópia mais rápida do DOM; ao mudar algo, atualiza a cópia, compara com o DOM real e aplica só as diferenças.

**Selecionar elementos**
- `getElementById()` → pelo `id`
- `querySelector()` → primeiro elemento que corresponde a um seletor CSS
- `querySelectorAll()` → todos os que correspondem ao seletor CSS

**Alterar elementos**
- `textContent` → texto do elemento
- `value` → valor de campos de formulário
- `classList` → adicionar/remover/alternar classes CSS
- `createElement()` → cria novos elementos
- `appendChild()` → adiciona elementos ao documento

## Exemplo: JS + DOM + evento
```js
const botao = document.querySelector("#botao");      // seleciona o botão
const texto = document.querySelector("#mensagem");   // seleciona onde exibir a mensagem

botao.addEventListener("click", () => {              // evento de clique
  texto.textContent = "Olá! O conteúdo foi alterado.";
});
```
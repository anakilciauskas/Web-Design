# HTML – Resumo

## O que é
- **HyperText Markup Language**: linguagem de marcação que define a **estrutura** das páginas web.
- Define o que é exibido no navegador (textos, imagens, links, tabelas) usando **tags (elementos)**.
- **HTML5**: melhor integração com CSS e JS (sites mais leves e funcionais), **novas tags semânticas** e um padrão universal para tags e funcionalidades.

## Estrutura básica
```html
<!DOCTYPE html>                <!-- declara HTML5 (necessário para os novos elementos) -->
<html lang="pt-BR">            <!-- início do documento; idioma -->
  <head>                       <!-- metadados / informações sobre o documento -->
    <meta charset="UTF-8">
    <title>Título da Página</title>   <!-- texto da aba do navegador -->
  </head>
  <body>                       <!-- conteúdo visível -->
  </body>
</html>
```
- `<html>`: indica ao navegador que o conteúdo é HTML.
- `<head>`: cabeçalho do documento (informações, não exibidas na página).
- `<body>`: corpo do documento, a parte exibida no navegador.

## Anatomia de uma tag
```html
<p>Olá, mundo!</p>
```
- `<p>` tag de abertura · `Olá, mundo!` conteúdo · `</p>` tag de fechamento.

**Elementos com e sem fechamento**
- Com abertura e fechamento: `<h1>Meu site</h1>`, `<p>Parágrafo</p>`
- Sem conteúdo interno (vazios): `<img src="..." alt="...">`, `<br>`

## Atributos
Fornecem informações adicionais sobre o elemento.
```html
<a href="https://www.google.com">Acessar Google</a>
<img src="foto.jpg" alt="Foto de uma paisagem">
```
- `href` → destino do link
- `src` → caminho da imagem
- `alt` → descrição da imagem (acessibilidade)

## Elementos semânticos (HTML5)
| Tag | Função |
|---|---|
| `<header>` | Cabeçalho (logotipo, título, busca...) da página ou de um artigo |
| `<nav>` | Navegação / agrupamento de links |
| `<section>` | Seção temática; agrupa conteúdo relacionado sob um tópico |
| `<article>` | Conteúdo independente e autocontido (faz sentido fora da página) |
| `<aside>` | Conteúdo à parte / barra lateral, não relacionado ao principal |
| `<footer>` | Rodapé do documento ou de uma seção |

- Usar `id` (ex.: `<footer id="rodape">`, `<section id="posts">`) ajuda a diferenciar elementos do mesmo tipo e permite links âncora (`href="#posts"`).
- Usar `class` quando houver vários elementos iguais (ex.: `<article class="post">`).

**Exemplo comentado**
```html
<section id="posts">
  <article class="post">
    <header>
      <h2>Meu blog</h2>
      Meu artigo
    </header>
  </article>
</section>
```

## Cabeçalhos de texto (headings)
- `<h1>` a `<h6>`: títulos e subtítulos, em ordem decrescente de importância e tamanho.
  - `<h1>` título mais importante (geralmente **um por página**); `<h2>` subtítulos do h1; `<h3>` subtítulos do h2; … `<h6>` menor nível.

## Parágrafos e quebras de linha
- `<p>`: bloco de texto separado, com espaçamento antes/depois.
- `<br>`: quebra de linha **sem** criar novo parágrafo.

## Formatação de texto
| Tag | Efeito |
|---|---|
| `<b>` / `<strong>` | Negrito |
| `<i>` / `<em>` | Itálico |
| `<sub>` | Subscrito |
| `<sup>` | Sobrescrito |
| ~~`<u>`, `<s>`/`<strike>`, `<center>`, `<font>`~~ | **Descontinuadas no HTML5** – usar CSS |

## Atributos antigos (obsoletos – hoje feitos com CSS)
Aparecem nos slides como contexto histórico; a recomendação atual é usar CSS.
- `<body>`: `bgcolor` (fundo), `background` (imagem de fundo), `text` (cor do texto), `link` (links normais, padrão azul), `alink` (link clicado, padrão vermelho), `vlink` (link visitado, padrão roxo).
- `align` em `<h1>`–`<h6>` e `<p>` (`left`, `right`, `center`, `justify`) → hoje `text-align` em CSS.
- `<font face size color>` → hoje `font-family`, `font-size`, `color`.

## Comentários
```html
<!-- Comentário de uma linha -->
<!--
  Comentário
  de várias linhas
-->
```
- É o único tipo de comentário oficial no HTML5.

## Como ligar CSS e JS ao HTML (visto nas outras aulas)
```html
<link rel="stylesheet" href="style.css">   <!-- no <head> -->
<script src="script.js"></script>          <!-- fim do <body> -->
```
# Fundamentos de Web Design

Web Design combina **princípios de design visual** com **tecnologias web** para criar interfaces digitais funcionais, atraentes e acessíveis.

## HTML – estrutura
Linguagem de marcação que define **o que é exibido** (textos, imagens, links, tabelas) por meio de *tags*.

```html
<!DOCTYPE html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8">
    <title>Título da Página</title>
  </head>
  <body>
    <!-- Conteúdo da página -->
  </body>
</html>
```

**Tags essenciais**

| Tag | Função |
|---|---|
| `<h1>`–`<h6>` | Títulos hierárquicos |
| `<p>` | Parágrafos |
| `<div>` | Container genérico (bloco) |
| `<span>` | Container inline |
| `<a>` | Links e âncoras |
| `<img>` | Imagens |

**Elementos semânticos**

| Tag | Função |
|---|---|
| `<header>` | Cabeçalho da página/seção |
| `<nav>` | Menu de navegação |
| `<main>` | Conteúdo principal |
| `<article>` | Conteúdo independente |
| `<section>` | Seção temática |
| `<aside>` | Conteúdo lateral |
| `<footer>` | Rodapé da página/seção |

## CSS – aparência e layout
- Define o estilo visual: cores, fontes, espaçamento, alinhamento, posições.
- **Separa estrutura (HTML) de apresentação**: páginas mais organizadas, reutilizáveis e fáceis de manter.
- Funciona com **seletores** e **propriedades**; boas práticas garantem consistência e legibilidade.
- **Box model**: *content → padding → border → margin*.

## JavaScript – interatividade
- Adiciona comportamento dinâmico: validação de formulários, animações, atualização de conteúdo sem recarregar a página (**AJAX**).
- **Eventos** (cliques, teclas, mouse, envio de formulários) fazem a página "reagir" ao usuário; **funções (handlers)** são chamadas automaticamente quando o evento ocorre.

## SEO com HTML
- Velocidade de carregamento
- Conteúdo de qualidade e atualizado
- Evitar texto em imagens
- Testar em diferentes navegadores
- Design responsivo (ver seção de responsividade)

## Design e UX
- **Design Visual**: estética (cores, tipografia, imagens, ícones, layout); reflete a identidade da marca.
- **UX (User Experience)**: site fácil e eficiente de usar; minimiza frustração e maximiza satisfação. Cobre navegação, organização do conteúdo e clareza.
- **UI (User Interface)**: elementos interativos (botões, menus, formulários), que devem ser intuitivos e responsivos.
  - *UX = sensação geral; UI = aparência e interação dos elementos específicos.*
- **Acessibilidade**: projetar para que todas as pessoas, inclusive com deficiências (visuais, auditivas, motoras, cognitivas), possam perceber, entender, navegar e interagir.
- **Prototipação**: simular interface e fluxo para testar ideias rapidamente antes do desenvolvimento final.

**Princípios de composição e usabilidade**
- **Hierarquia visual**: ordena os elementos por relevância e guia o olhar
- **Equilíbrio**: distribui os elementos, evitando sobrecarga visual
- **Contraste**: destaca o que é importante (cor, tamanho, forma)
- **Proximidade**: agrupa itens relacionados
- **Repetição / Consistência**: padrões uniformes reforçam a identidade
- **Feedback**: respostas claras às ações do usuário
- **Eficiência**: tarefas com mínimo esforço

## Responsividade
Capacidade do site de se adaptar a diferentes dispositivos e telas (desktop, tablet, smartphone), com experiência consistente.

- **Mobile-first**: começar pelo layout mobile
- **Layouts fluidos**: `%` em vez de pixels
- **Imagens flexíveis**: `max-width: 100%`
- **Unidades relativas**: `rem`, `em`, `vh`, `vw`
- **Viewport meta tag**: garante escala correta nos dispositivos
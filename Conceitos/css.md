# CSS – Resumo

## O que é
- **Cascading Style Sheets**: define a **aparência** das páginas (cores, fontes, margens, alinhamentos, larguras, alturas, elementos flutuantes).
- Permite alinhar componentes, distribuir espaços e criar layouts que unem estética e funcionalidade, mantendo páginas organizadas e responsivas.
- Muitas propriedades equivalem às antigas do HTML, mas com **mais flexibilidade e padronização**:
  ```html
  <body bgcolor="#FF0000">            <!-- HTML (antigo) -->
  ```
  ```css
  body { background-color: #FF0000; } /* CSS */
  ```

## Sintaxe
```css
seletor { propriedade: valor; }
```
- **Seletor**: em qual elemento a regra se aplica (ex.: `body`, `p`).
- **Propriedade**: o atributo a modificar (ex.: `background-color`).
- **Valor**: a configuração desejada (ex.: `#FF0000`).

## Seletores: tag, classe e ID
| Seletor | Sintaxe | Uso |
|---|---|---|
| Tag | `p { ... }` | Todos os elementos daquela tag |
| **Classe** | `.botao-primario { ... }` | Mesmo estilo em **múltiplos** elementos; consistência e manutenção |
| **ID** | `#cabecalho-principal { ... }` | Elemento **único**; também serve para âncoras e para seleção precisa via JavaScript |

```css
.botao-primario { background: blue; color: red; padding: 10px; }
#cabecalho-principal { height: 80px; background: #333; }
```
```html
<div class="exemplo">...</div>   <!-- aplica .exemplo -->
```

## Três formas de aplicar CSS
| Forma | Como | Quando usar |
|---|---|---|
| **In-line** | atributo `style` no elemento | Só testes/ajustes pontuais |
| **Interno** | tag `<style>` no `<head>` | Estilo usado em **uma única página** |
| **Externo** | arquivo `.css` + `<link>` | **Mais recomendada**: centraliza, reutiliza e mantém consistência em várias páginas |

```html
<p style="color: red; font-size: 20px;">Texto vermelho e maior</p>   <!-- in-line -->

<style>
  p { color: blue; font-size: 18px; }
</style>                                                              <!-- interno -->

<link rel="stylesheet" href="estilos.css">                           <!-- externo -->
```

## Propriedades principais

### Cor e texto
| Propriedade | Função | Exemplo |
|---|---|---|
| `color` | Cor do texto | `color: #ff0000;` ou `color: red;` |
| `background-color` | Cor de fundo | `background-color: #0000ff;` |
| `font-family` | Fonte (com alternativa genérica) | `font-family: Arial, sans-serif;` |
| `font-size` | Tamanho do texto (px, em, rem, %) | `font-size: 16px;` / `1.2rem` |
| `text-align` | Alinhamento horizontal do texto | `center`, `justify`... |

### Espaçamento e caixa (box model)
| Propriedade | Função | Exemplo |
|---|---|---|
| `margin` | Espaço **fora** da borda (distância de outros elementos) | `margin: 20px;` · `margin: 10px 5px 15px 20px;` (top, right, bottom, left) |
| `padding` | Espaço **dentro** da borda (entre borda e conteúdo) | `padding: 15px;` · `padding: 10px 20px;` (vertical, horizontal) |
| `border` | Espessura, estilo e cor da borda | `border: 2px solid black;` |
| `width` / `height` | Largura e altura | `width: 300px; height: 200px;` |

### Exibição e posicionamento
| Propriedade | Função | Exemplo |
|---|---|---|
| `display` | Como o elemento é renderizado | `block`, `inline`, `flex` |
| `position` | Método de posicionamento (static, relative, absolute, fixed) | `position: relative;` |
| `top`, `right`, `bottom`, `left` | Posição precisa (usadas **junto com** `position`) | `top: 10px; left: 20px;` |

## Exemplo completo dos slides
```css
body {
  margin: 20px;
  padding: 0;
  background-color: #f0f0f0;
  font-family: Arial, sans-serif;
}

.exemplo {
  color: #ff0000;
  background-color: #0000ff;
  font-family: 'Courier New', monospace;
  font-size: 18px;
  margin: 20px;
  padding: 15px;
  border: 2px solid black;
  width: 300px;
  height: 200px;
  display: block;
  position: relative;
  top: 10px;
  left: 20px;
  text-align: center;
}
```

## Para ir além
- Existem **centenas de outras propriedades** (layouts complexos, animações, efeitos, design responsivo). Referência: *developer.mozilla.org* (MDN).
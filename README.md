# Lumina — Loja de iPhone Seminovo (Premium)

Site inspirado no iPlace, porém com design **mais elegante e editorial**.
Feito 100% em **HTML + CSS + JavaScript puro** — perfeito para treinar.

## ✨ O que tem de diferente do iPlace

| iPlace | Lumina (esta versão) |
|---|---|
| Tipografia padrão sans-serif | **Instrument Serif** + Inter (estilo editorial) |
| Cores primárias azul/branco | Paleta **off-white + dourado champagne** |
| Cards retangulares simples | Cards com **animações sutis**, hover refinado |
| Header básico | Header **glassmorphism** com blur |
| Sem filtros funcionais visualmente ricos | **Color dots**, range slider, checkboxes elegantes |

## 📁 Arquivos

```
iphone-elegante/
├── index.html       ← Estrutura
├── style.css        ← Design system completo
├── script.js        ← Filtros, ordenação, carrinho, toasts
└── imagens/         ← Fotos dos iPhones
```

## 🎓 Conceitos para estudar

### HTML
- Tags semânticas (`<header>`, `<section>`, `<article>`, `<aside>`, `<footer>`)
- Atributos de acessibilidade (`aria-label`, `alt`)
- `loading="lazy"` em imagens
- Form com newsletter

### CSS
- **Variáveis CSS** (`--bg`, `--accent`, etc.) → tema unificado
- **CSS Grid** (layout principal, grid de produtos)
- **Flexbox** (header, cards, botões)
- **Glassmorphism** (`backdrop-filter: blur()`)
- **`clamp()`** para tipografia responsiva
- **Animações** (`@keyframes fadeUp`)
- **Transições com easing** (`cubic-bezier`)
- **`aspect-ratio`** para imagens consistentes
- Media queries para responsividade

### JavaScript
- **Render dinâmico** com template literals
- **Filtros combinados** (modelo + cor + preço)
- **Ordenação** com `Array.sort()`
- **Estado centralizado** (`state` object)
- **Event delegation** para botões dinâmicos
- **Toast notifications** com timeout
- `Intl.NumberFormat` (`toLocaleString` em BRL)

## 🚀 Como abrir

Basta clicar duas vezes em `index.html` ou usar:

```bash
# Com Python
python3 -m http.server 8000

# Com Node
npx serve .
```

Depois acesse `http://localhost:8000`.

## 🧪 Exercícios sugeridos

1. **Adicionar mais produtos** ao array `PRODUCTS` em `script.js`
2. **Criar página de detalhes** ao clicar no card
3. **Persistir o carrinho** com `localStorage`
4. **Implementar tema escuro** alternando variáveis CSS
5. **Adicionar busca** por nome no header
6. **Animar a entrada** dos cards conforme entram na viewport (Intersection Observer)
7. **Carrinho lateral** (drawer) ao clicar no ícone

Bom estudo! ◐

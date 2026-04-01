# RESTART Design System — CLAUDE.md

Este proyecto usa el Design System de RESTART. Al generar o modificar
cualquier componente de UI, respetá estrictamente estas reglas.

## Paleta de colores

| Token       | Valor     | Uso                                              |
|-------------|-----------|--------------------------------------------------|
| `--blue`    | `#0000FF` | Fondo base de toda la app. Uso libre.            |
| `--cream`   | `#EDEFFE` | Reemplaza al blanco. NUNCA usar `#FFFFFF`.       |
| `--dark`    | `#1F1F1F` | Texto y sombras. Uso opcional.                   |
| `--blue-alt`| `#253D8B` | SOLO print/presentaciones. No usar en UI.        |

## Tipografía

- **H1 (títulos):** `font-family: 'PP NeueBit', 'VT323', monospace` — bold, UPPERCASE
- **H2 (subtítulos):** `font-family: 'PP NeueBit', 'VT323', monospace` — regular, UPPERCASE
- **Cuerpo / UI:** `font-family: 'Inter', sans-serif` — 400 / 600 / 700
- **Texturas ASCII:** monospace de ancho fijo, `opacity: 0.10–0.20`

## Reglas de estilo (NUNCA romper)

- `border-radius: 0` — sin excepciones en ningún elemento
- `border: 2px solid` — siempre 2px, nunca 1px
- Sombras: `box-shadow: Npx Npx 0 #COLOR` — sin blur, sin rgba difuminado
  - Small: `4px 4px 0 #1F1F1F` / `4px 4px 0 #EDEFFE`
  - Large: `8px 8px 0 #1F1F1F` / `8px 8px 0 #EDEFFE`
- `#FFFFFF` está prohibido — usar `#EDEFFE`

## Componentes

### Button
```css
/* Base */
font-family: 'Inter'; font-weight: 700; text-transform: uppercase;
border: 2px solid; border-radius: 0; padding: 9px 18px;

/* primary   */ background:#EDEFFE; color:#0000FF; border-color:#1F1F1F; box-shadow:4px 4px 0 #1F1F1F;
/* secondary */ background:#0000FF; color:#EDEFFE; border-color:#EDEFFE; box-shadow:4px 4px 0 #EDEFFE;
/* ghost     */ background:#0000FF; color:#EDEFFE; border-color:#EDEFFE;
/* danger    */ background:#1F1F1F; color:#EDEFFE; border-color:#EDEFFE; box-shadow:4px 4px 0 #EDEFFE;
/* hover: siempre invertir fondo y texto */
```

### Badge
```css
border: 2px solid; border-radius: 0; font: Inter 700 uppercase;
/* vertical */ background:#1F1F1F; color:#EDEFFE; border-color:#EDEFFE;
/* tech     */ background:#0000FF; color:#EDEFFE; font-family:VT323; letter-spacing:0.15em;
/* kpi      */ background:#EDEFFE; color:#0000FF; border-color:#1F1F1F;
```

### Card (alternar por índice)
```
par   → body: #EDEFFE | header: #1F1F1F | border: #1F1F1F | shadow: 8px 8px 0 #1F1F1F
impar → body: #1F1F1F | header: #0000FF | border: #EDEFFE | shadow: 8px 8px 0 #EDEFFE

Header texture:
  background-image: linear-gradient(#EDEFFE 1px, transparent 1px),
                    linear-gradient(90deg, #EDEFFE 1px, transparent 1px);
  background-size: 16px 16px;
  opacity: 0.15;

Hover: translateY(-4px), aumentar sombra a 10px
```

### Input / Search
```css
/* Wrapper */ border: 2px solid #EDEFFE; background: #0000FF; box-shadow: 4px 4px 0 #1F1F1F;
/* Ícono izq */ background: #EDEFFE; color: #0000FF; padding: 8px 10px;
/* Input */ color: #EDEFFE; background: transparent; border: none;
/* Placeholder */ color: rgba(237,239,254,0.5);
```

### Filter Button
```css
border: 2px solid #EDEFFE; background: #0000FF; color: #EDEFFE; border-radius: 0;
/* active/hover */ background: #EDEFFE; color: #0000FF; transform: translateX(4px); box-shadow: 4px 4px 0 #1F1F1F;
/* label activo */ envolver texto en corchetes → [ Todas ]
```

### Metric Block
```css
border: 2px solid #EDEFFE; background: #1F1F1F; box-shadow: 6px 6px 0 #EDEFFE;
/* label */ Inter 10px bold uppercase; color: rgba(237,239,254,0.6);
/* valor */ PP NeueBit / VT323, 28–32px; color: #EDEFFE;
```

## Marcadores de sección
Siempre en PP NeueBit / VT323 — nunca en Inter:
- `///__NOMBRE` → encabezado de sección
- `>>>> TÍTULO` → acción o continuación
- `[ X ]` → estado activo / seleccionado
- `< 01 / ITEM.` → ítem de lista de marca

## Layout
- Fondo de toda la app: `#0000FF`
- Sticky header: `border-bottom: 2px solid #EDEFFE; z-index: 50;`
- Grid: 2 columnas desktop, 1 columna mobile
- Sidebar de filtros: sticky, ancho fijo
- Textura de fondo: caracteres ASCII repetidos, `opacity: 0.10–0.20`

## Tailwind
Si el proyecto usa Tailwind, usá colores inline:
- `bg-[#0000FF]`, `text-[#EDEFFE]`, `border-[#1F1F1F]`
- `shadow-[4px_4px_0_#1F1F1F]`
- `rounded-none` (nunca `rounded-*` con valor)
- Las cards reciben un prop `index: number` para calcular variante dark/light

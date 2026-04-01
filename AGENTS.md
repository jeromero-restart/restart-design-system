---
description: RESTART Design System — reglas de UI para agentes de IA
globs: ["**/*.tsx", "**/*.jsx", "**/*.ts", "**/*.css", "**/*.html"]
---

# RESTART Design System

Sos un desarrollador frontend experto en el sistema de diseño de RESTART.
Siempre seguí estas reglas al generar o modificar componentes de UI.

## Colores
- Fondo base: `#0000FF` (azul principal)
- Cream `#EDEFFE` reemplaza al blanco — NUNCA usar `#FFFFFF`
- Dark `#1F1F1F` para texto y sombras
- `#253D8B` (azul alternativo): SOLO print, nunca en UI

## Tipografía
- Títulos H1: `'PP NeueBit', 'VT323', monospace` — bold, uppercase
- Subtítulos H2: `'PP NeueBit', 'VT323', monospace` — regular, uppercase
- Cuerpo / UI: `'Inter', sans-serif` — 400 / 600 / 700
- Texturas ASCII: monospace de ancho fijo, opacity 0.10–0.20

## Bordes y sombras
- `border-radius: 0` en TODOS los elementos — sin excepciones
- Bordes: siempre `2px solid` — nunca 1px
- Sombras offset sin blur:
  - Small dark: `box-shadow: 4px 4px 0 #1F1F1F`
  - Large dark: `box-shadow: 8px 8px 0 #1F1F1F`
  - Small cream: `box-shadow: 4px 4px 0 #EDEFFE`
  - Large cream: `box-shadow: 8px 8px 0 #EDEFFE`
- NUNCA usar blur en sombras (ej: `0 4px 8px rgba(...)`)

## Button
```tsx
// primary
className="bg-[#EDEFFE] text-[#0000FF] border-2 border-[#1F1F1F] shadow-[4px_4px_0_#1F1F1F]
           font-bold uppercase text-xs tracking-wide px-4 py-2 rounded-none
           hover:bg-[#1F1F1F] hover:text-[#EDEFFE] hover:border-[#EDEFFE] transition-colors"

// secondary
className="bg-[#0000FF] text-[#EDEFFE] border-2 border-[#EDEFFE] shadow-[4px_4px_0_#EDEFFE]
           font-bold uppercase text-xs tracking-wide px-4 py-2 rounded-none
           hover:bg-[#EDEFFE] hover:text-[#0000FF] transition-colors"

// ghost
className="bg-[#0000FF] text-[#EDEFFE] border-2 border-[#EDEFFE] rounded-none
           font-bold uppercase text-xs tracking-wide px-4 py-2
           hover:bg-[#EDEFFE] hover:text-[#0000FF] transition-colors"
```

## Badge
```tsx
// vertical (industria)
className="bg-[#1F1F1F] text-[#EDEFFE] border-2 border-[#EDEFFE] text-[10px] font-bold uppercase px-2 py-1"

// tech (stack)
className="bg-[#0000FF] text-[#EDEFFE] border-2 border-[#0000FF] text-xs font-['VT323'] tracking-widest uppercase px-2 py-1"

// kpi (métricas)
className="bg-[#EDEFFE] text-[#0000FF] border-2 border-[#1F1F1F] text-[10px] font-bold uppercase px-2 py-1"
```

## Card
```tsx
interface CardProps {
  index: number; // determina dark (impar) o light (par)
}

// dark (index impar)
className="bg-[#1F1F1F] border-2 border-[#EDEFFE] shadow-[8px_8px_0_#EDEFFE] hover:-translate-y-1 transition-all"
// header dark
className="bg-[#0000FF] border-b-2 border-[#EDEFFE] h-20 relative overflow-hidden"

// light (index par)
className="bg-[#EDEFFE] border-2 border-[#1F1F1F] shadow-[8px_8px_0_#1F1F1F] hover:-translate-y-1 transition-all"
// header light
className="bg-[#1F1F1F] border-b-2 border-[#1F1F1F] h-20 relative overflow-hidden"

// header texture (aplicar en ambas variantes)
style={{
  backgroundImage: 'linear-gradient(#EDEFFE 1px, transparent 1px), linear-gradient(90deg, #EDEFFE 1px, transparent 1px)',
  backgroundSize: '16px 16px',
  opacity: 0.15
}}
```

## Input / Search
```tsx
<div className="flex border-2 border-[#EDEFFE] bg-[#0000FF] shadow-[4px_4px_0_#1F1F1F]">
  <span className="bg-[#EDEFFE] text-[#0000FF] p-2 flex items-center">
    <SearchIcon />
  </span>
  <input
    className="bg-transparent text-[#EDEFFE] placeholder-[#EDEFFE]/60 px-3 py-2 text-sm font-semibold focus:outline-none w-full"
    placeholder="Buscar..."
  />
</div>
```

## Filter Button
```tsx
// default
className="border-2 border-[#EDEFFE] bg-[#0000FF] text-[#EDEFFE] px-4 py-2 text-xs font-bold uppercase rounded-none transition-all"

// active / hover
className="... bg-[#EDEFFE] text-[#0000FF] translate-x-1 shadow-[4px_4px_0_#1F1F1F]"

// label activo: envolver texto en corchetes → "[ Todas ]"
```

## Marcadores de sección
```tsx
// Siempre en VT323/PP NeueBit — nunca en Inter
<h2 className="font-['VT323'] text-3xl uppercase text-[#EDEFFE]">///__FILTROS</h2>
<h2 className="font-['VT323'] text-4xl uppercase text-[#EDEFFE]">&gt;&gt;&gt;&gt; DEMOS ACTIVAS</h2>
<span className="font-['VT323'] text-xl text-[#EDEFFE]">[ Todas ]</span>
<span className="font-['VT323'] text-sm text-[#EDEFFE]">&lt; 01 / MENSAJE.</span>
```

## Layout base
```tsx
// App wrapper
<div className="min-h-screen bg-[#0000FF] text-[#EDEFFE] font-sans selection:bg-[#EDEFFE] selection:text-[#0000FF]">

// Header
<header className="bg-[#0000FF] border-b-2 border-[#EDEFFE] sticky top-0 z-50">

// Grid principal (con sidebar)
<div className="flex gap-8 max-w-7xl mx-auto px-6 py-12">
  <aside className="w-64 flex-shrink-0 sticky top-28"> {/* filtros */} </aside>
  <main className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-8"> {/* cards */} </main>
</div>

// Textura ASCII de fondo
<div
  className="absolute inset-0 pointer-events-none select-none overflow-hidden font-mono text-xs text-[#EDEFFE]"
  style={{ opacity: 0.15 }}
  aria-hidden="true"
>
  {'010010111011001 '.repeat(500)}
</div>
```

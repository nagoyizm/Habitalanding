---
name: Agendio — Gestión Integral para Alojamientos Turísticos
description: Landing todo-en-uno para cabañas, hostales y hospedajes turísticos chilenos.
colors:
  primary: "#1C3A28"
  primary-deep: "#0B1B12"
  primary-soft: "#F3F7F2"
  accent: "#D99A2B"
  accent-soft: "#FAEACF"
  cream: "#FBF7F0"
  cream-warm: "#F5EFE4"
  ink: "#1C2B22"
  paper: "#ffffff"
typography:
  display:
    fontFamily: "Space Grotesk, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 5vw, 3.75rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Space Grotesk, system-ui, sans-serif"
    fontSize: "clamp(1.875rem, 3vw, 2.25rem)"
    fontWeight: 700
    lineHeight: 1.15
  title:
    fontFamily: "Space Grotesk, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "Outfit, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.6
  label:
    fontFamily: "Outfit, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    letterSpacing: "0.1em"
  wordmark:
    fontFamily: "Space Grotesk, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    letterSpacing: "0.22em"
    textTransform: "uppercase"
rounded:
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  pill: "9999px"
spacing:
  container-x: "1rem 1.5rem"
  section-y: "6rem 8rem"
  card: "1.25rem 1.5rem"
  panel: "2rem 2.5rem"
  gap: "1rem 1.5rem"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.primary-deep}"
    rounded: "{rounded.pill}"
    padding: "1.25rem 2rem"
    typography: "700 1rem/1 Space Grotesk"
  button-primary-hover:
    backgroundColor: "{colors.accent-soft}"
  button-header:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.paper}"
    rounded: "{rounded.md}"
    padding: "0.625rem 1.5rem"
    typography: "700 0.875rem/1 Outfit"
  button-secondary:
    backgroundColor: "rgba(255,255,255,0.1)"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "1.25rem 2rem"
    typography: "700 1rem/1 Outfit"
  input-text:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0.75rem 1rem"
    typography: "400 1rem/1.5 Outfit"
  card-feature:
    backgroundColor: "rgba(255,255,255,0.6)"
    rounded: "{rounded.xl}"
    padding: "1.25rem 1.5rem"
  card-plan:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.xl}"
    padding: "1.5rem"
  card-plan-highlight:
    backgroundColor: "#F3F7F2"
    rounded: "{rounded.xl}"
    padding: "1.5rem"
  nav-link:
    textColor: "#57534e"
    typography: "500 0.875rem/1 Outfit"
---

# Design System: Agendio

## Overview

**Creative North Star: "El Cuaderno del Dueño"**

Agendio se presenta como el registro limpio y bien llevado de quien administra su alojamiento: la calma de tener reservas, huéspedes, finanzas y limpieza en un solo lugar, sin perseguir papeles. La voz es cálida y humana — como la recepción de un hostal bien atendido — cercana, en español de Chile y orientada a resultados, nunca fría ni burocrática.

La estética aterriza en la cabaña chilena de montaña con un aire rural-chic premium: **bosque profundo como color estructural y ámbar cálido como acento** sobre cremas cálidos y blancos. El diseño es refinado y contenido: tipografía geométrica renovada (Space Grotesk en display, Outfit en cuerpo), radios generosos, profundidad que aparece solo como respuesta al estado (hover elevado, presión táctil) y movimiento calmado (reveals suaves al scroll, animaciones cinematográficas dentro de los mockups del producto). La densidad es media-baja: el aire es parte del mensaje de orden y control.

**Key Characteristics:**
- Paleta de cabaña de montaña: bosque profundo (#1C3A28) como estructura y ámbar (#D99A2B) como acento, sobre cremas cálidos, tinta y blancos.
- Doble familia geométrica: Space Grotesk para display/wordmark, Outfit para cuerpo y etiquetas.
- Radios generosos (12/16/24px) y tarjetas de bordes suaves.
- Profundidad por elevación por estado: sombras al hover, active:scale como presión.
- Movimiento calmado y cinematográfico dentro de los mockups de la app.
- Copy siempre en español de Chile.

## Colors

Bosque profundo como color estructural y ámbar cálido como acento escaso, sobre una base de cremas cálidos, blancos y piedra, para una sensación acogedora, confiable y premium.

### Primary
- **Bosque** (#1C3A28): el color estructural de la marca. Botones del header y formulario, footer oscuro, wordmark. Aporta profundidad y calma.
- **Bosque Profundo** (#0B1B12): hover/pressed del estructural; fondo del hero y del footer.
- **Bosque Claro** (#6F9A76 / #A2C2A4): iconos sobre tarjetas y acentos suaves de fondo.

### Accent
- **Ámbar** (#D99A2B): el acento único. CTA primario del hero, badge del plan destacado, iconos de features, hovers de enlaces y checks de beneficios. Aparece en acciones y puntos de énfasis, nunca en grandes áreas.
- **Ámbar Claro** (#EEBE6C / #FAEACF): hover del CTA y fondos suaves de iconos/badges.

### Neutral
- **Crema Cabaña** (#FBF7F0): fondo base del landing.
- **Crema Térmica** (#F5EFE4): fondos alternos (planes, formulario).
- **Piedra** (stone-50→950): escalas de texto y bordes. Texto de cuerpo stone-600/700, bordes stone-100/200.
- **Tinta Bosque** (#1C2B22): color de texto base (foreground).
- **Blanco** (#ffffff): tarjetas, superficies elevadas y campos.

### Named Rules
**La Regla del Bosque y el Ámbar.** El bosque estructura (superficies profundas, CTA de header/formulario) y el ámbar enfatiza (una acción, un icono, un badge por región). Las superficies descansan en crema y blanco; más de un elemento ámbar por región deja de ser énfasis y se convierte en ruido.

## Typography

**Display Font:** Space Grotesk (con system-ui, sans-serif como fallback)
**Body Font:** Outfit
**Wordmark:** Space Grotesk, 700, uppercase, tracking 0.22em

**Character:** una pareja geométrica renovada — Space Grotesk da carácter editorial a titulares y wordmark (mayúsculas con espaciado amplio como firma visual), mientras Outfit mantiene el cuerpo cercano y legible. Juntas sostienen la personalidad rural-chic premium sin perder calidez.

### Hierarchy
- **Display** (700, clamp(2.25rem→3.75rem), line-height 1.1, tracking -0.02em): H1 del hero y apertura de página.
- **Headline** (700, clamp(1.875rem→2.25rem), line-height 1.15): H2 de secciones (features, planes).
- **Title** (700, 1.125rem, line-height 1.3): H3 de tarjetas de features y planes.
- **Body** (500, 1rem→1.25rem, line-height 1.6): textos descriptivos; en párrafos largos, línea de ~60ch.
- **Label** (500, 0.875rem, tracking 0.1em, MAYÚSCULAS): eyebrow del hero ("Descubre la nueva forma de operar") y etiquetas de la app.

### Named Rules
**La Regla de la Doble Familia.** Space Grotesk para display y wordmark; Outfit para cuerpo y etiquetas. La jerarquía se construye con familia + peso + tamaño + tracking.

## Layout

Contenedor centrado con padding horizontal de 1rem en móvil y 1.5rem en desktop (px-4 md:px-6); secciones con margen vertical generoso de 6rem→8rem (py-24 md:py-32). Flujo vertical de una columna. Rejillas: features en 1/2/3 columnas según breakpoint (sm/lg), planes en 1/3 columnas, showcase en filas alternadas (texto-izquierda / imagen-derecha, invertidas en desktop). El ritmo vertical es amplio: espacio entre filas de showcase de 8rem (space-y-32). La densidad media-baja refuerza la idea de orden.

## Elevation & Depth

Sistema **elevado y táctil**: la profundidad se transmite con sombras que responden al estado, no con capas tonales. En reposo, las tarjetas usan una sombra ambiental sutil; al hover suben con una sombra más fuerte, y los botones ofrecen feedback de presión con `active:scale-95`. El hero proyecta una sombra dramática bajo el mockup del navegador para anclar la composición.

### Shadow Vocabulary
- **Ambiente de tarjeta** (`0 8px 30px rgba(0,0,0,0.04)`): tarjetas y plan en reposo.
- **Tarjeta elevada** (`0 8px 30px rgba(0,0,0,0.08)`): hover de tarjetas.
- **Panel principal** (`0 20px 50px rgba(0,0,0,0.6)`): mockup del navegador en el hero.
- **Panel flotante** (`0 20px 25px -5px rgba(0,0,0,0.1)`, `0 8px 10px -6px rgba(0,0,0,0.1)`): formulario de cotización y plan destacado.

### Named Rules
**La Regla Elevado-por-Estado.** Nada flota sin razón: la elevación aparece como respuesta al hover, foco o estado activo, nunca como decoración estática.

## Shapes

Lenguaje de formas redondeado y acogedor, con radios progresivos: inputs y botones de header en 12px, tarjetas e iconos en 16/24px, y CTAs y badges en pill (9999px). Las tarjetas usan un anillo interior sutil (`ring-black/5`) que define el borde sin contraste duro; los límites se dibujan con bordes finos stone-100/200.

## Components

### Botones
- **Shape:** pill (9999px) para CTAs del hero; 12px para header y formulario.
- **Primario del hero:** fondo ámbar (#D99A2B), texto bosque profundo (#0B1B12), peso 700. Padding: 1.25rem 2rem.
- **Estructural:** fondo bosque (#1C3A28), texto blanco. Header 0.625rem 1.5rem; formulario 0.875rem 1.5rem a ancho completo.
- **Hover / Focus:** primario ámbar → ámbar claro (#EEBE6C); estructural → bosque profundo (#0B1B12); `active:scale-95` como feedback táctil; transición 150-300ms.
- **Secundario / Ghost:** en el hero, `rgba(255,255,255,0.1)` con `backdrop-blur` y borde `white/30`.

### Tarjetas
- **Corner Style:** 24px.
- **Fondo:** blanco; las de features usan `rgba(255,255,255,0.6)` con `backdrop-blur-xl` y borde `white/80`.
- **Shadow Strategy:** ambiente en reposo → elevada al hover (ver Elevation).
- **Borde:** stone-100/200; el plan destacado usa borde bosque de 2px y fondo bosque claro (#F3F7F2).
- **Padding interno:** 1.25rem→1.5rem; el plan destacado lleva un badge pill "Más popular" flotando sobre el borde superior.

### Inputs / Fields
- **Style:** fondo blanco, borde stone-200, radio 12px, padding 0.75rem 1rem.
- **Focus:** anillo de foco bosque (`ring-2 ring-primary-600/20`) + borde primary-600.
- **Error / Disabled:** deshabilitado a 70% de opacidad y sin feedback de escala.

### Navegación
- **Style:** header fijo, fondo `rgba(251,247,240,0.85)` con `backdrop-blur-md`, borde inferior primary-100, altura 4rem.
- **Enlaces:** 0.875rem, piedra-600, hover ámbar.
- **Móvil:** la navegación de enlaces se oculta (md:flex); permanecen logo y CTA "Iniciar Sesión".

### Mockups interactivos (Signature)
- **El Calendario:** paleta arena (`#faf6ee` fondo, `#dfd6c2` bordes, `#e6dec9` controles, `#dfa35c` activo) con verde salvia (#4b6f50) para confirmación; los bloques de reserva se codifican por estado (ámbar pendiente, verde confirmado, azul en edición, gris bloqueo).
- **Finanzas:** fondo menta (#f4f9f9), tarjetas blancas con borde slate-200, curva de ingresos azul #3b82f6 sobre gradiente, donuts por tipo de habitación y forma de pago.
- **Habitaciones:** KPIs de ocupación con estados verde/rojo/ámbar y dropdown "Limpia y Lista".
- **Reservas Online:** mockup oscuro de la página pública del huésped — fondo degradado `#05140b → #0c2618 → #081910`, acento esmeralda `#34d399` / `#6ee7b7`, tarjetas `rgba(16,36,24,0.6)` con borde `rgba(255,255,255,0.14)`, CTA degradado `#1b4d32 → #339c63`. Micro-tipografía 8–11px como lenguaje de mini-UI. Aplicar bajo el mismo patrón de los demás mockups (canvas 560×420 con `ScaledAnimation`); no trasladar esta paleta oscura al landing (que permanece crema/verde bosque claro).

## Do's and Don'ts

### Do:
- **Do** usar el bosque como estructura y el ámbar solo como acento: una acción, un icono, un badge por región.
- **Do** mantener contraste crema/blanco con tinta bosque (#1C2B22) y piedra-700 para texto sobre fondos claros.
- **Do** usar radios generosos y bordes suaves stone-100/200.
- **Do** dar feedback táctil en cada interacción (hover elevado, active:scale-95).
- **Do** respetar el ritmo de aire: secciones de 6-8rem, gaps de 1-1.5rem.
- **Do** escribir copy en español de Chile; etiquetas en MAYÚSCULAS con tracking solo para eyebrows.
- **Do** usar Space Grotesk (display/wordmark) + Outfit (cuerpo); wordmark en mayúsculas con tracking amplio.

### Don't:
- **Don't** pintar grandes áreas con ámbar; el énfasis se diluye.
- **Don't** mezclar la paleta verde menta anterior ni los lenguajes arena/oscuros de los mockups con el sistema del landing sin propósito.
- **Don't** usar más de las dos familias (Space Grotesk + Outfit); la jerarquía se resuelve con peso y tamaño.
- **Don't** usar sombras duras o capas abundantes; la elevación es por estado.
- **Don't** usar gradientes morados/azul neón ni glassmorphism pesado; la calidez es crema, bosque y ámbar.

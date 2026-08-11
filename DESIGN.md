---
name: Agendio — Gestión Integral para Alojamientos Turísticos
description: Landing todo-en-uno para cabañas, hostales y hospedajes turísticos chilenos.
colors:
  primary: "#3f8f6b"
  primary-deep: "#337357"
  primary-soft: "#eaf8f0"
  cream: "#FEFDF9"
  cream-warm: "#FAF7F2"
  ink: "#252A26"
  paper: "#ffffff"
typography:
  display:
    fontFamily: "Outfit, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 5vw, 3.75rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Outfit, system-ui, sans-serif"
    fontSize: "clamp(1.875rem, 3vw, 2.25rem)"
    fontWeight: 700
    lineHeight: 1.15
  title:
    fontFamily: "Outfit, system-ui, sans-serif"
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
    fontFamily: "mooxy, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 800
    letterSpacing: "0.15em"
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
    backgroundColor: "{colors.primary}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "1.25rem 2rem"
    typography: "700 1rem/1 Outfit"
  button-primary-hover:
    backgroundColor: "{colors.primary-deep}"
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
    backgroundColor: "#F4F9F6"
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

La estética aterriza en la cabaña chilena: verde bosque como acento único sobre cremas cálidos y blancos. El diseño es refinado y contenido: una sola familia tipográfica (Outfit), radios generosos, profundidad que aparece solo como respuesta al estado (hover elevado, presión táctil) y movimiento calmado (reveals suaves al scroll, animaciones cinematográficas dentro de los mockups del producto). La densidad es media-baja: el aire es parte del mensaje de orden y control.

**Key Characteristics:**
- Paleta de cabaña: verde bosque sobre cremas cálidos, tinta y blancos.
- Una sola familia tipográfica geométrica y redondeada (Outfit) + wordmark de marca (mooxy).
- Radios generosos (12/16/24px) y tarjetas de bordes suaves.
- Profundidad por elevación por estado: sombras al hover, active:scale como presión.
- Movimiento calmado y cinematográfico dentro de los mockups de la app.
- Copy siempre en español de Chile.

## Colors

Un solo acento — verde bosque — sobre una base de cremas cálidos, blancos y piedra, para una sensación acogedora y confiable.

### Primary
- **Verde Bosque** (#3f8f6b): el acento único. Botones primarios, hover de enlaces, iconos, borde y badge del plan destacado. Aparece en acciones y puntos de énfasis, nunca en grandes áreas.
- **Verde Bosque Profundo** (#337357): hover/pressed del acento; barras de progreso y estados "guardado" dentro de la app.
- **Verde Bosque Claro** (#7acaa4 / #a9e0c5): iconos sobre tarjetas y acentos suaves de fondo.

### Neutral
- **Crema Cabaña** (#FEFDF9): fondo base del landing.
- **Crema Térmica** (#FAF7F2): fondos alternos (planes, footer) y fondo del calendario de la app.
- **Piedra** (stone-50→950): escalas de texto y bordes. Texto de cuerpo stone-600/700, encabezados stone-900, bordes stone-100/200.
- **Tinta** (#252A26): color de texto base (foreground) y del wordmark.
- **Blanco** (#ffffff): tarjetas, superficies elevadas y campos.

### Named Rules
**La Regla del Acento Escaso.** El verde bosque es el acento: vive en acciones, iconos y un borde por tarjeta. Las superficies descansan en crema y blanco; más de un elemento verde por región deja de ser énfasis y se convierte en ruido.

## Typography

**Display Font:** Outfit (con system-ui, sans-serif como fallback)
**Body Font:** Outfit
**Label/Mono Font:** Outfit (no se usa mono; el wordmark "agendio" usa la fuente de marca mooxy)

**Character:** una sola familia geométrica y redondeada hace todo el trabajo tipográfico: cercana y técnica a la vez. El wordmark de marca, con su espaciado amplio (0.15em), actúa como firma visual del producto.

### Hierarchy
- **Display** (700, clamp(2.25rem→3.75rem), line-height 1.1, tracking -0.02em): H1 del hero y apertura de página.
- **Headline** (700, clamp(1.875rem→2.25rem), line-height 1.15): H2 de secciones (features, planes).
- **Title** (700, 1.125rem, line-height 1.3): H3 de tarjetas de features y planes.
- **Body** (500, 1rem→1.25rem, line-height 1.6): textos descriptivos; en párrafos largos, línea de ~60ch.
- **Label** (500, 0.875rem, tracking 0.1em, MAYÚSCULAS): eyebrow del hero ("Descubre la nueva forma de operar") y etiquetas de la app.

### Named Rules
**La Regla de una Familia.** Outfit para todo: display, cuerpo y etiquetas. La jerarquía se construye con peso, tamaño y tracking, no con familias distintas.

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
- **Primario:** fondo verde bosque (#3f8f6b), texto blanco, peso 700. Padding: hero 1.25rem 2rem; header 0.625rem 1.5rem; formulario 0.875rem 1.5rem a ancho completo.
- **Hover / Focus:** fondo verde bosque profundo (#337357); `active:scale-95` como feedback táctil; transición 150-300ms.
- **Secundario / Ghost:** en el hero, `rgba(255,255,255,0.1)` con `backdrop-blur` y borde `white/30`.

### Tarjetas
- **Corner Style:** 24px.
- **Fondo:** blanco; las de features usan `rgba(255,255,255,0.6)` con `backdrop-blur-xl` y borde `white/80`.
- **Shadow Strategy:** ambiente en reposo → elevada al hover (ver Elevation).
- **Borde:** stone-100/200; el plan destacado usa borde verde bosque de 2px y fondo menta suave (#F4F9F6).
- **Padding interno:** 1.25rem→1.5rem; el plan destacado lleva un badge pill "Más popular" flotando sobre el borde superior.

### Inputs / Fields
- **Style:** fondo blanco, borde stone-200, radio 12px, padding 0.75rem 1rem.
- **Focus:** anillo de foco verde (`ring-2 ring-primary-500/20`) + borde primary-500.
- **Error / Disabled:** deshabilitado a 70% de opacidad y sin feedback de escala.

### Navegación
- **Style:** header fijo, fondo `rgba(254,253,249,0.8)` con `backdrop-blur-md`, borde inferior stone-200, altura 4rem.
- **Enlaces:** 0.875rem, piedra-600, hover verde bosque.
- **Móvil:** la navegación de enlaces se oculta (md:flex); permanecen logo y CTA "Iniciar Sesión".

### Mockups interactivos (Signature)
- **El Calendario:** paleta arena (`#faf6ee` fondo, `#dfd6c2` bordes, `#e6dec9` controles, `#dfa35c` activo) con verde salvia (#4b6f50) para confirmación; los bloques de reserva se codifican por estado (ámbar pendiente, verde confirmado, azul en edición, gris bloqueo).
- **Finanzas:** fondo menta (#f4f9f9), tarjetas blancas con borde slate-200, curva de ingresos azul #3b82f6 sobre gradiente, donuts por tipo de habitación y forma de pago.
- **Habitaciones:** KPIs de ocupación con estados verde/rojo/ámbar y dropdown "Limpia y Lista".

## Do's and Don'ts

### Do:
- **Do** usar la escala verde solo como acento: una acción, un icono, un borde por tarjeta.
- **Do** mantener contraste crema/blanco con tinta (#252A26) y piedra-700 para texto sobre fondos claros.
- **Do** usar radios generosos y bordes suaves stone-100/200.
- **Do** dar feedback táctil en cada interacción (hover elevado, active:scale-95).
- **Do** respetar el ritmo de aire: secciones de 6-8rem, gaps de 1-1.5rem.
- **Do** escribir copy en español de Chile; etiquetas en MAYÚSCULAS con tracking solo para eyebrows.

### Don't:
- **Don't** pintar grandes áreas con verde bosque; el énfasis se diluye.
- **Don't** introducir una segunda familia tipográfica; Outfit resuelve toda la jerarquía.
- **Don't** usar sombras duras o capas abundantes; la elevación es por estado.
- **Don't** mezclar el lenguaje arena del calendario mockup con el sistema del landing sin propósito.
- **Don't** usar gradientes morados/azul neón ni glassmorphism pesado; la calidez es crema y verde.

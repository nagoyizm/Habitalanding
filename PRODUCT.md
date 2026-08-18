# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Dueños de cabañas, hostales y hospedajes turísticos en Chile** (perfil no técnico) que hoy operan con hojas de cálculo, WhatsApp y papel, y buscan ordenar reservas, huéspedes y finanzas.
- **Administradores de operaciones medianas con equipo** (recepción, limpieza) que necesitan coordinar staff, asignar roles y permisos, y mantener la operación en tiempo real.
- Ambos perfiles son el usuario primario; el producto debe servir a propietarios pequeños y a operaciones con equipo.

## Product Purpose

Centraliza y automatiza la gestión integral de alojamientos turísticos: reservas, calendario de disponibilidad, base de datos de huéspedes, finanzas, limpieza, inventario, mensajería y canales de venta. El éxito se mide en operación sin fricción: sin reservas dobles, sin clientes sin responder, sin herramientas dispersas, y con decisiones basadas en datos.

## Positioning

Plataforma **todo-en-uno** para alojamientos turísticos que combina:
1. Unificación de reservas, huéspedes, finanzas y limpieza en un solo flujo (frente a Excel/WhatsApp/agendas dispersas).
2. **Sincronización de canales (Booking, Airbnb)** que garantiza no dejar de responder a clientes potenciales y evita reservas dobles.
3. Hecho **para el mercado chileno** por ahora: en español, adaptado a la operación local de cabañas y hostales.

## Operating Context

- Operadores chilenos de cabañas, hostales, hoteles y recintos vacacionales.
- Rutina diaria: gestionar reservas y disponibilidad, check-in/check-out, coordinar limpieza, comunicarse con huéspedes vía WhatsApp, y administrar anuncios en Booking/Airbnb.
- La plataforma se usa desde navegador web (dashboard). Las capturas de interfaz existentes están en español.
- El landing (este repo) es el punto de entrada pública: debe convertir visitantes en solicitudes de cotización.

## Capabilities and Constraints

- **Calendario intuitivo:** disponibilidad visual, drag & drop para reasignar estadías, bloqueo automático anti doble reserva.
- **Base de datos de huéspedes:** registro centralizado, preferencias e historial de visitas.
- **Reportes y analíticas:** ocupación, RevPAR, ingresos, pagos pendientes y proyecciones en tiempo real.
- **Gestión de roles:** administradores, recepcionistas y personal operativo con permisos por función.
- **Automatización y mensajería WhatsApp:** confirmaciones, recordatorios y bots para consultas frecuentes.
- **Multipropiedad y conexiones:** sincronización con Booking y Airbnb, múltiples alojamientos desde una cuenta maestra.
- **Gestión de limpieza:** estados de habitación en tiempo real y notificaciones al equipo de aseo.
- **Planes:** Básico (hasta 5 habitaciones, calendario, clientes, reportes básicos, soporte email), Pro (hasta 12, reportes avanzados, automatización, labores), Enterprise (más de 12 hasta 2 recintos, conexión Booking/Airbnb, soporte prioritario) y Página Web (servicio de diseño de sitio web a medida).
- **Contacto/leads:** formulario de cotización que envía a `contacto@agendio.cl` vía Resend.
- **Dominios:** sitio público `agendio.cl`; app `app.agendio.cl` (login).
- **Stack técnico del landing:** Next.js 16, React 19, Tailwind CSS 4, Resend, lucide-react.
- **Idioma:** español de Chile (`es_CL`).
- Hechos explícitamente no decididos: precios numéricos de los planes y detalle de los modelos de facturación.

## Brand Commitments

- Nombre público: **Agendio** (el nombre del repositorio, "campinaplanner", no es la marca pública).
- Identidad **flexible**: el nombre se mantiene, pero logo, paleta de colores y tipografía pueden rediseñarse previa aprobación del usuario.
- Tono de comunicación actual: cercano, claro y orientado a resultados, en español.
- Assets de marca existentes (referencia, no vinculantes): `/images/logo-habita-round.png` y `/images/logo-habita-green.png` (nombrados legacy "habita"), wordmark con fuente `mooxy` (`/fonts/mooxy.ttf`).

## Evidence on Hand

- `/images/ui_dashboard_es.png` — captura del dashboard (también imagen OG, 1200x630).
- `/images/calendar_ui.png` — captura del calendario.
- `/images/guest_ui.png` — captura de gestión de huéspedes.
- `/images/whatsapp_ui.png` — captura de mensajería WhatsApp.
- `/images/cabin_bg.png` — foto de cabaña interior (uso en hero).
- **Ausencias que no deben fabricarse:** no hay testimonios, casos de estudio, datos de clientes reales, ni precios numéricos publicados. Ninguna afirmación comercial (clientes, benchmarks, ingresos de clientes) puede inventarse; si el diseño requiere demostración, debe etiquetarse como sintética y listarse para reemplazo.

## Product Principles

1. **Todo-en-uno:** eliminar el caos de herramientas dispares (Excel, WhatsApp, agendas) unificando la operación en un solo flujo.
2. **Nunca dejar clientes sin respuesta:** la sincronización de canales y la automatización por WhatsApp son la garantía central de disponibilidad y respuesta.
3. **Primero el mercado chileno:** todo en español y adaptado a la operación real de cabañas y hostales locales.
4. **Sin fricción operativa:** arrastrar y soltar, estados en tiempo real y pocos clics para la tarea diaria; la interfaz no debe exigir esfuerzo técnico.
5. **Decisiones basadas en datos:** reportes claros de ocupación, ingresos y RevPAR para maximizar ganancias.

## Accessibility & Inclusion

- El landing y la plataforma deben cumplir WCAG 2.2 AA (teclado, estados de foco visibles, contraste).
- No se confirmaron requisitos de usuario adicionales específicos; el estándar anterior es la referencia requerida.

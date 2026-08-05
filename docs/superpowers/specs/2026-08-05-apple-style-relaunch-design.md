# Relanzamiento "Apple style" de la landing de 1step

## Contexto

Esta landing ya pasó por un rediseño editorial/minimalista (ver [2026-08-05-landing-redesign-design.md](./2026-08-05-landing-redesign-design.md)) que reemplazó el look "navy oscuro + azul + gradientes" original por un sistema papel+serif+verde bosque. Ese sistema sigue vigente en el código al momento de escribir este spec.

Este spec lo **reemplaza por completo** con una nueva dirección visual ("tecnológico estilo Apple": negro/blanco, tipografía nativa enorme, tarjetas redondeadas, scroll-reveal) y además incorpora cambios reales del negocio que quedaron desactualizados en el copy:

- **Ya no hay una promesa fija de "30 días".** El tiempo de implementación depende del alcance de cada cliente. Todo texto que mencione "30 días" o "todo en 30 días" se elimina.
- **El precio de implementación no tiene techo.** "USD 3.000 – 5.000" pasa a "Desde USD 3.000" (arranca ahí, escala según alcance).
- **1step ahora ofrece 4 servicios**, no solo software a medida: Software a medida, Páginas web, Automatizaciones, y **M.A.I.L.O**.
- **M.A.I.L.O** es un producto nuevo: un asistente de voz para empresas (hardware físico + suscripción) entrenado con la información propia de cada empresa para evitar alucinaciones, que centraliza automatizaciones y ayuda a la toma de decisiones. Se vende a **USD 600 (hardware) + USD 30/mes (suscripción)**. No es el protagonista de la landing (no es el hero) — aparece como una sección propia destacada, con foto real del dispositivo, en el cuerpo de la página.

## Objetivo

Rediseñar visualmente **toda** la landing (mismo alcance que el spec anterior: toda la página, no una sección) hacia un lenguaje "tecnológico estilo Apple" — negro/blanco, tipografía nativa del sistema, mucho espacio negativo, tarjetas redondeadas con sombra suave, animaciones de scroll-reveal — y **reescribir el copy desde cero** para reflejar el negocio actual (sin promesa de 30 días, precio sin techo, y los 4 servicios incluyendo M.A.I.L.O).

**Fuera de alcance:** nueva arquitectura de rutas (sigue siendo una sola página `/`), tracking/analytics, formulario propio (el CTA sigue apuntando al mismo Google Form), rediseño del widget de chat externo (Forja) más allá de actualizar su color de acento.

## Dirección visual (validada con mockups)

- **Dos superficies, no una:** el Hero y la sección de M.A.I.L.O usan un fondo **negro puro** (evocando la foto real del dispositivo, que está fotografiado en un ambiente oscuro). El resto de las secciones (Problem, Servicios, ForWho, Pricing, Footer) usan un **gris muy claro** con tarjetas blancas — el patrón real de apple.com, no un tema oscuro/claro completo intercambiable.
- **Un wave sutil**, solo como transición del Hero (negro) a la primera sección clara — en ningún otro punto de la página.
- **Tipografía nativa del sistema** (`-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`) en vez de Google Fonts — la misma técnica que usa apple.com para que cada SO renderice su propia fuente del sistema (San Francisco en Apple, Segoe UI en Windows). Reemplaza a Newsreader + Public Sans del rediseño anterior.
- **Tarjetas redondeadas (18px) con sombra suave**, no los bordes finos/hairline del rediseño editorial anterior.
- **Botones pill** (`border-radius: 980px`, el valor literal que usa Apple), no los links subrayados del rediseño anterior.
- **Scroll-reveal**: cada sección/tarjeta aparece con fade + slide-up (24px) al entrar en el viewport, vía `IntersectionObserver`, respetando `prefers-reduced-motion`. Sin librerías nuevas.
- La `Navbar` es **siempre oscura con blur** (glass), fija, sin importar qué sección haya debajo — así se evita la lógica de "cambia de estado según scroll" del rediseño anterior (que solo tenía sentido con fondo claro).

## Sistema de diseño

### Paleta (reemplaza los tokens del rediseño editorial en `globals.css`)

| Token | Valor | Uso |
|---|---|---|
| `--bg-dark` | `#000000` | Fondo de Hero y sección M.A.I.L.O |
| `--fg-on-dark` | `#F5F5F7` | Texto principal sobre negro |
| `--muted-on-dark` | `#A1A1A6` | Texto secundario sobre negro (gris real de Apple) |
| `--accent-dark` | `#34C759` | Acento verde sobre negro (verde sistema de Apple) |
| `--bg-light` | `#F5F5F7` | Fondo de Problem, Servicios, ForWho, Pricing, Footer |
| `--bg-card` | `#FFFFFF` | Fondo de tarjetas sobre `--bg-light` |
| `--fg-on-light` | `#1D1D1F` | Texto principal sobre claro (casi-negro real de Apple) |
| `--muted-on-light` | `#6E6E73` | Texto secundario sobre claro |
| `--accent-light` | `#1F8A4C` | Acento verde sobre claro (más saturado que `--accent-dark` para mantener contraste AA sobre blanco/gris claro) |
| `--border-light` | `#D2D2D7` | Divisores finos sobre fondo claro |
| `--error` | `#C0392B` | Terracota/rojo apagado para "No es para" en ForWho |
| `--radius-card` | `18px` | Radio de tarjetas |
| `--radius-pill` | `980px` | Radio de botones pill |
| `--shadow-card` | `0 1px 3px rgba(0,0,0,0.08)` | Sombra base de tarjeta |
| `--shadow-card-hover` | `0 8px 24px rgba(0,0,0,0.10)` | Sombra en hover |

No queda ningún token del sistema anterior (`--background` papel, `--primary` verde bosque como acento único, `--font-serif`/`--font-newsreader`, etc.) — se reemplazan enteros.

### Tipografía

- Familia: stack nativo del sistema (ver arriba), sin `next/font/google`. `layout.tsx` deja de cargar Newsreader/Public Sans.
- `h1` (Hero): ~48–56px, `font-weight: 700`, `letter-spacing: -0.02em`, `line-height: 1.05`.
- `h2` (títulos de sección): ~34–40px, `font-weight: 700`, `letter-spacing: -0.015em`.
- `h3` (títulos de tarjeta): ~20px, `font-weight: 600`.
- Cuerpo: `17px` (tamaño base real de apple.com), `font-weight: 400`.
- Eyebrow/label: `12–13px`, `font-weight: 600`, `letter-spacing: 0.02em`, uppercase opcional.
- Nada de itálicas ni serif — eso pertenecía al lenguaje editorial anterior.

### Motion (nuevo)

Se crea un componente cliente reutilizable `src/components/Reveal.tsx`:

- Envuelve un `children` y le agrega, vía `IntersectionObserver`, una clase que dispara `opacity: 0 → 1` y `transform: translateY(24px) → translateY(0)` en ~550ms `ease-out`, una sola vez (no se re-anima al salir/entrar de nuevo).
- Si `window.matchMedia('(prefers-reduced-motion: reduce)').matches` es `true`, el contenido se muestra directamente sin animación (sin transform inicial).
- Se usa envolviendo cada sección completa y, dentro de secciones con grilla de tarjetas (Problem, Servicios), envolviendo cada tarjeta individualmente con un pequeño `transition-delay` escalonado (stagger) por índice.

### Iconografía

Se reutiliza `src/components/icons.tsx` del rediseño anterior (line icons stroke-only, ya con `aria-hidden="true"`) para Problem y Servicios — siguen encajando en un lenguaje minimalista tipo SF Symbols. Se agregan 2 iconos nuevos para las features de M.A.I.L.O:

- `IconMic` — asistente de voz.
- `IconSparkle` — ayuda a la toma de decisiones / IA.

(La automatización de M.A.I.L.O reutiliza `IconBolt`, ya existente.)

### Ilustraciones (se retiran)

`src/components/illustrations.tsx` (los triángulos abstractos del rediseño editorial) **deja de usarse** — ni el nuevo Hero ni la nueva sección de Servicios lo necesitan (el Hero Apple-style es puramente tipográfico + wave; M.A.I.L.O usa la foto real del producto en su lugar). El archivo se elimina.

### Assets pendientes

- **Foto real de M.A.I.L.O**: el usuario la compartió en el chat de brainstorming, pero no existe todavía como archivo en el repo. Antes de poder implementar la tarea de la sección M.A.I.L.O, hace falta que el usuario la guarde en `public/images/mailo-device.jpg` (o la comparta como archivo para que se guarde ahí). Esto se marca como bloqueante solo para esa tarea puntual, no para el resto del plan.

## Arquitectura de contenido (reemplaza toda la página)

El orden de secciones cambia de `Hero, Problem, Solution, Included, ForWho, Pricing, Footer` a `Hero, Problem, Servicios, Mailo, ForWho, Pricing, Footer` — **se elimina el componente `Solution`** ("Qué hace 1step" con el checklist de 4 puntos): su función de puente entre "el problema" y "los servicios concretos" ahora la cumple una línea de intro corta al principio de `Servicios`, evitando una sección redundante ahora que los servicios están listados de forma concreta. `Included` se renombra conceptualmente a `Servicios` (mismo archivo, contenido y propósito distintos).

### Navbar (negro/glass, sin cambio de estado por scroll)

- Fondo `rgba(0,0,0,0.72)` + `backdrop-filter: blur(20px)`, siempre, fija arriba.
- Logo: el isotipo de triángulos ya es blanco — vuelve a mostrarse tal cual (sin el `filter: invert(1)` que se le agregó en el rediseño editorial para que se viera sobre fondo claro).
- CTA: botón pill sólido en `--accent-dark`, texto negro.

### Hero (negro)

- Eyebrow: `1STEP — TECNOLOGÍA OPERATIVA`
- Titular (`h1`): `Tu operación. Sin fricción.`
- Subtítulo: `Software a medida, automatizaciones y un asistente de IA propio para que tu negocio deje de perder tiempo en tareas manuales.`
- CTA pill: `Ver si mi negocio califica →` (mismo link a Google Forms que hoy)
- Wave SVG en el borde inferior, transicionando a `--bg-light`.

### Problem (claro)

- Título: `¿Te suena familiar?`
- 4 tarjetas blancas redondeadas con sombra, cada una con icono + frase corta (mismos 4 pain points del rediseño anterior, sin cambios de fondo: Excel/WhatsApp/papel, horas perdidas, decisiones a ciegas, cada uno a su manera).
- Cierre: cita destacada `Todo eso tiene un costo — todos los meses.` (estilo pull-quote, adaptado a fondo claro con acento `--accent-light`).

### Servicios (claro, antes "Included")

- Intro corta: `Así lo resolvemos:`
- Título: `Qué hacemos`
- 4 tarjetas:
  1. **Software a medida** — `Sistemas internos diseñados para tu operación. Sin plantillas, sin límites de alcance.`
  2. **Páginas web** — `Sitios rápidos y bien construidos que representan tu marca como corresponde.`
  3. **Automatizaciones** — `Conectamos tus herramientas para que el trabajo se haga solo.`
  4. **M.A.I.L.O** — `Tu propio asistente de IA, entrenado con la información de tu empresa.` + link `Conocer M.A.I.L.O →` que hace scroll a la sección `#mailo`.

### M.A.I.L.O (negro, sección propia)

- Eyebrow: `PRESENTAMOS M.A.I.L.O`
- Título: `El asistente que conoce tu empresa.`
- Cuerpo: `M.A.I.L.O es un asistente de voz entrenado con la información real de tu negocio — sin alucinaciones, sin respuestas genéricas. Centraliza tus automatizaciones y te ayuda a tomar decisiones con datos, no con intuición.`
- 3 features en fila (icono + frase corta): `Entrenado con tu información` (IconSparkle), `Centraliza automatizaciones` (IconBolt), `Te ayuda a decidir` (IconMic).
- Foto real del dispositivo (ver "Assets pendientes"), en tarjeta redondeada con sombra, sobre el fondo negro.
- Precio: `USD 600` (hardware, pago único) + `USD 30/mes` (suscripción) — mismo tratamiento visual que la sección Pricing pero acá embebido en esta sección, no duplicado en Pricing.

### ForWho (claro)

- Mismo contenido y estructura que el rediseño anterior (`Es para: negocios de servicios que ya facturan` / `No es para: emprendedores sin ingresos, ideas sin operación real, quien busca lo más barato`), restyleado a tarjetas Apple (blancas, redondeadas, sin el borde de color lateral del rediseño editorial — el check/cross de `icons.tsx` sigue cumpliendo esa función).

### Pricing (claro, enfocado solo en software a medida)

- Título: `Precio del software a medida`
- Implementación: `Desde USD 3.000` (ya no `3.000 – 5.000`) + `Pago único · el alcance define el total, sin techo fijo`.
- Mantenimiento: `USD 300 – 500/mes` (sin cambios).
- Guarantee (pull-quote): `Si no genera ahorro o mejora operativa, no avanzamos.` (sin cambios, sigue siendo válido).
- **No** se repite el precio de M.A.I.L.O acá — ya se muestra en su propia sección para no duplicar/fragmentar la información de un producto con modelo de precio distinto (hardware + suscripción vs. proyecto + mantenimiento).

### Footer (claro)

- CTA pill: `Ver si mi negocio califica →`
- Copyright: `© 2025 1step.`

## Testing

Sin lógica de negocio compleja nueva más allá del `Reveal` (IntersectionObserver) y el scroll del ancla `#mailo` — el testing es visual: dev server en desktop y mobile, más una verificación manual de que `Reveal` no re-dispara la animación al hacer scroll hacia arriba y hacia abajo repetidamente, y que con `prefers-reduced-motion` activado el contenido aparece sin animar. No se agregan tests automatizados nuevos (el proyecto no tiene framework de testing instalado).

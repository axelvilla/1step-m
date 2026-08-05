# Rediseño de la landing de 1step

## Contexto

El sitio es una landing de una sola página (`src/app/page.tsx`) con las secciones Navbar, Hero, Problem, Solution, Included, ForWho, Pricing y Footer. No existe una ruta `/servicios` separada — esta landing completa es "la página de servicios" a la que se refiere el pedido.

El estilo visual actual (fondo navy oscuro `#0B1120`, acento azul `#3B82F6`, gradientes de texto, glow radial, pill badges, emojis como iconos, bento grid con sombra) sigue el patrón visual por defecto de sitios "generados con IA": es el mismo lenguaje que usan la mayoría de landings de SaaS hechas rápido con un LLM. El objetivo de este rediseño es eliminar esos tics visuales y darle una identidad propia, sin tocar el copy ni la estructura de información (mismas secciones, mismo contenido, mismo flujo de conversión hacia el formulario de Google).

## Objetivo

Rediseñar visualmente toda la landing (todas las secciones) manteniendo el copy y la funcionalidad actuales (links al form de Google, estructura de secciones), cambiando la dirección estética a un lenguaje editorial/minimalista que no se lea como una plantilla genérica de IA.

**Fuera de alcance:** cambios de copy, nuevas secciones, cambios de arquitectura de Next.js, tracking/analytics, contenido nuevo. Es un rediseño visual puro sobre la estructura existente.

## Dirección visual (validada con mockups)

- **Estilo**: minimalista / editorial — fondo claro, tipografía protagonista, casi sin adornos, mucho whitespace. Nada de dark navy, gradientes de fondo, glow radial ni animaciones flotantes.
- **Acento**: verde bosque (evita el azul genérico de SaaS).
- **Imágenes**: se elimina el screenshot de dashboard (`hero-dashboard.png`) y `automation.png`; se reemplazan por una ilustración geométrica abstracta original, inspirada en el isotipo de 1step (los tres triángulos de `1step-nobg.png`), construida en SVG inline (no una foto de stock ni un mockup de producto falso).
- **Iconografía**: se eliminan todos los emojis usados como "iconos" (⚙️🎨⚡🔗🛡️❌⏳📉😵‍💫✅👉). Se reemplazan por un set propio de 6-7 glifos de línea (stroke 1.5px, sin relleno, dibujados a mano como SVG), en el color de acento o en tinta.

## Sistema de diseño

### Paleta (reemplaza `globals.css:1-24`)

| Token | Valor actual | Valor nuevo | Uso |
|---|---|---|---|
| `--background` | `#0B1120` (navy) | `#F4F1EC` (papel crudo) | fondo general |
| `--foreground` | `#F8FAFC` | `#14140F` (casi negro cálido) | texto principal |
| `--primary` | `#3B82F6` (azul) | `#2F5D45` (verde bosque) | acento, links, énfasis |
| `--primary-hover` | `#2563EB` | `#254A38` | hover del acento |
| `--secondary` | `#1E293B` | `#EDE8DD` (papel un tono más oscuro) | fondos de sección alternos |
| `--muted` | `#94A3B8` (gris azulado) | `#7A7566` (gris cálido) | texto secundario |
| `--border` | `#334155` | `#DDD6C7` | líneas finas |
| `--card-bg` | `#111827` | *(se elimina el concepto de "card" con fondo propio)* | — |
| `--success` / `--error` | verde/rojo saturados | `#2F5D45` / `#8B4A3A` (terracota apagado) | estados puntuales |

No hay modo oscuro alternativo: es una sola paleta clara.

### Tipografía

- **Titulares (`h1`-`h3`)**: `Newsreader` (Google Fonts, variable, con itálica real) vía `next/font/google`. Reemplaza el `font-weight: 800` con gradiente por peso normal/medium y uso de itálica para énfasis.
- **Cuerpo y UI**: `Public Sans` (Google Fonts) vía `next/font/google`, reemplaza `Inter`.
- Se elimina `-webkit-background-clip: text` con gradiente (usado en `.highlight` de Hero) — el énfasis pasa a ser itálica en color de acento, no gradiente.

### Espaciado y efectos

- `.section` pasa de `padding: 5rem 0` a un espaciado más generoso y ligeramente asimétrico (ej. `7rem 0 6rem`).
- Se eliminan de raíz: `box-shadow` con glow de color, `.glow` (radial gradient absoluto del Hero), `@keyframes float` y su animación, cualquier `backdrop-filter`/blur.
- Los botones sólidos (`.btn-primary`, `.btn-secondary`) se reemplazan por un único patrón de "link de acción": texto + flecha `→` + `border-bottom` de 1px, sin relleno ni radius.
- Los "cards" con `border` + `box-shadow` (Problem, Included, Pricing) se reemplazan por filas/listas separadas por `border-top`/`border-bottom` de 1px — el layout de grid se mantiene donde ya funciona (Problem, Included) pero sin el tratamiento de "caja flotante".

### Iconografía (nuevo)

Se crea `src/components/icons/` con ~7 componentes SVG de línea, mapeados 1:1 a los emojis que reemplazan:

| Emoji actual | Sección | Nuevo glifo |
|---|---|---|
| ❌ | Problem | `IconCross` (línea, no relleno) |
| ⏳ | Problem | `IconHourglass` (línea) |
| 📉 | Problem | `IconTrendDown` (línea) |
| 😵‍💫 | Problem | `IconScatter` (línea, puntos dispersos) |
| ⚙️🎨⚡🔗🛡️ | Included | `IconGear`, `IconLayout`, `IconBolt`, `IconLink`, `IconShield` (todos línea) |
| ✅ | Solution/ForWho | `IconCheck` (trazo simple) |
| 👉 | Problem/Pricing | *(se elimina; el énfasis pasa a la cita itálica con borde izquierdo, sin glifo)* |

Todos comparten `stroke="currentColor"` y `strokeWidth={1.5}` para heredar color por contexto (acento o texto).

## Secciones (cambios puntuales)

- **Navbar**: transparente sobre el fondo papel, sin barra oscura ni blur. Wordmark en serif. CTA como link subrayado. Borde inferior de 1px que aparece recién al hacer scroll (requiere un pequeño estado de scroll con `useEffect`/`IntersectionObserver` o un listener simple de `scroll`).
- **Hero**: se quita el `.pill` con fondo/borde — pasa a un label en mayúsculas sin caja. Titular con itálica verde en "negocios de servicios" en vez de gradiente. Se quita `.glow` y la animación `float`. La imagen de dashboard se reemplaza por la ilustración SVG abstracta. El CTA pasa a link subrayado con flecha.
- **Problem**: las 4 cards con `box-shadow`/emoji pasan a filas con glifo de línea a la izquierda y `border-top` fino. El pain point final se convierte en cita itálica con `border-left` verde, sin emoji.
- **Solution**: se reemplaza `automation.png` por la ilustración SVG (misma familia visual que el Hero, variante distinta). El checklist de 4 items pasa de cards con fondo a una lista simple con `IconCheck` + divisores finos. "Todo en 30 días" queda como frase grande en itálica sin caja de gradiente.
- **Included**: el bento grid pasa a lista numerada editorial (01-05) con glifo de línea + título + descripción, separadas por líneas finas, sin sombras.
- **ForWho**: se mantienen las dos columnas; los bullets pasan a `IconCheck` (columna "Es para") y un `IconCross` en tono terracota apagado (columna "No es para") en vez de texto plano.
- **Pricing**: las cards con sombra pasan a dos columnas con un divisor central fino; montos en serif grande. El guarantee final usa el mismo tratamiento de cita itálica que Problem.
- **Footer**: CTA como link subrayado en vez de botón grande; copyright en versalitas pequeñas; borde superior fino en vez de fondo de color.

## Testing

Sin lógica de negocio nueva — el testing es visual: levantar el dev server y revisar cada sección en desktop y mobile (breakpoint existente en `Solution.module.css` de 900px se mantiene como referencia). No se agregan tests automatizados nuevos.

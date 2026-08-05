# Relanzamiento "Apple style" de 1step — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reemplazar el sistema visual editorial actual (papel + serif + verde bosque, ver `docs/superpowers/plans/2026-08-05-landing-redesign.md`) por un lenguaje "tecnológico estilo Apple" (negro/blanco, tipografía nativa del sistema, tarjetas redondeadas, scroll-reveal), y reescribir todo el copy para reflejar el negocio actual: sin promesa de 30 días, precio de implementación sin techo, y 4 servicios (software a medida, páginas web, automatizaciones, M.A.I.L.O — un asistente de voz con hardware propio).

**Architecture:** Reemplazo total de tokens/tipografía en `globals.css`/`layout.tsx`, un componente cliente nuevo y reutilizable (`Reveal.tsx`, scroll-reveal vía `IntersectionObserver`), 2 iconos nuevos agregados a `icons.tsx`, reescritura completa de cada sección existente, una sección completamente nueva (`Mailo.tsx`), y eliminación de la sección `Solution` y del módulo `illustrations.tsx` (ya no se usan). Un solo componente por archivo, todos consumiendo el mismo sistema de tokens.

**Tech Stack:** Next.js 16 / React 19 / TypeScript / CSS Modules. Sin librerías nuevas — el scroll-reveal se implementa a mano con `IntersectionObserver` (sin `framer-motion` ni similares) y la tipografía usa el stack nativo del sistema operativo (sin `next/font/google`).

**Sobre testing:** el proyecto no tiene ningún framework de testing instalado (`package.json` solo define `dev`, `build`, `start`, `lint`). Cada tarea usa `npx tsc --noEmit` como verificación de tipos y una verificación visual puntual en el dev server, igual que en el plan anterior.

---

## Antes de empezar

- [ ] **Confirmar que el dev server está corriendo (o levantarlo)**

```bash
curl -s -o /dev/null -w "%{http_code}" http://localhost:3000 || true
```

Si no devuelve `200`, levantarlo:

```bash
node_modules/.bin/next dev
```

(usar `node_modules/.bin/next` directo, no `npm run dev` — en este entorno `npm run dev` puede fallar por resolución de PATH). Dejalo corriendo en background durante todo el plan.

---

### Task 1: Tokens de diseño, tipografía nativa y metadata (fundación)

**Files:**
- Modify: `src/app/globals.css` (reemplazo completo)
- Modify: `src/app/layout.tsx` (reemplazo completo)

- [ ] **Step 1: Reemplazar `src/app/globals.css` completo**

```css
:root {
  --bg-dark: #000000;
  --fg-on-dark: #F5F5F7;
  --muted-on-dark: #A1A1A6;
  --accent-dark: #34C759;

  --bg-light: #F5F5F7;
  --bg-card: #FFFFFF;
  --fg-on-light: #1D1D1F;
  --muted-on-light: #6E6E73;
  --accent-light: #1F8A4C;

  --border-light: #D2D2D7;
  --error: #C0392B;

  --radius-card: 18px;
  --radius-pill: 980px;
  --shadow-card: 0 1px 3px rgba(0, 0, 0, 0.08);
  --shadow-card-hover: 0 8px 24px rgba(0, 0, 0, 0.10);

  --font-sans: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
}

* {
  box-sizing: border-box;
  padding: 0;
  margin: 0;
}

html,
body {
  max-width: 100vw;
  overflow-x: hidden;
  background-color: var(--bg-light);
  color: var(--fg-on-light);
  font-family: var(--font-sans);
  font-size: 17px;
  scroll-behavior: smooth;
}

a {
  color: inherit;
  text-decoration: none;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

.section {
  padding: 7rem 0 6rem;
}

.section-dark {
  background: var(--bg-dark);
  color: var(--fg-on-dark);
}

.pill-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-family: var(--font-sans);
  font-weight: 600;
  font-size: 0.95rem;
  padding: 0.7rem 1.4rem;
  border-radius: var(--radius-pill);
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.pill-btn:hover {
  transform: translateY(-1px);
}

.pill-btn-dark {
  background: var(--accent-dark);
  color: #000;
}

.pill-btn-light {
  background: var(--accent-light);
  color: #fff;
}

.eyebrow {
  display: block;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  margin-bottom: 1rem;
}

.eyebrow-dark {
  color: var(--accent-dark);
}

.eyebrow-light {
  color: var(--accent-light);
}

h1,
h2,
h3,
h4,
h5,
h6 {
  font-family: var(--font-sans);
  font-weight: 700;
  letter-spacing: -0.02em;
}

h1 {
  font-size: 3.25rem;
  line-height: 1.05;
}

h2 {
  font-size: 2.25rem;
  line-height: 1.1;
  margin-bottom: 1.5rem;
}

h3 {
  font-size: 1.25rem;
  font-weight: 600;
}

.text-muted-dark {
  color: var(--muted-on-dark);
}

.text-muted-light {
  color: var(--muted-on-light);
}

.text-center {
  text-align: center;
}

.card {
  background: var(--bg-card);
  border-radius: var(--radius-card);
  box-shadow: var(--shadow-card);
  transition: box-shadow 0.25s ease, transform 0.25s ease;
}

.card:hover {
  box-shadow: var(--shadow-card-hover);
  transform: translateY(-2px);
}

.grid {
  display: grid;
  gap: 1.5rem;
}

.grid-4 {
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
}

.pull-quote {
  font-size: 1.375rem;
  font-weight: 600;
  line-height: 1.4;
}
```

- [ ] **Step 2: Reemplazar `src/app/layout.tsx` completo**

```tsx
import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";

export const metadata: Metadata = {
  title: "1step | Software Operativo a Medida",
  description: "Software a medida, automatizaciones y un asistente de IA propio para que tu negocio deje de perder tiempo en tareas manuales.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>
        {children}
        <Script src="https://forja-starter-e30c16.1stepcontacto.workers.dev/widget.js"
        data-color="#34c759"
        strategy="afterInteractive" />
      </body>
    </html>
  );
}
```

Notas:
- Se elimina la carga de `Newsreader`/`Public_Sans` vía `next/font/google` — la tipografía pasa a ser el stack nativo del sistema operativo, definido enteramente en `globals.css` (`--font-sans`).
- `data-color` del widget externo pasa de `#2f5d45` (verde bosque del rediseño editorial) a `#34c759` (verde de acento sobre negro de este rediseño).
- La `description` del metadata ya no menciona "30 días" — ese dato de negocio ya no es válido (ver spec).
- Esta tarea deja temporalmente rotos los estilos de todos los componentes (siguen usando clases que ya no existen, como `.link-action`, `.font-serif`, etc.) — se corrige tarea por tarea. Es esperado.

- [ ] **Step 3: Type-check**

```bash
npx tsc --noEmit
```

Expected: sin errores de TypeScript.

- [ ] **Step 4: Commit**

```bash
git add src/app/globals.css src/app/layout.tsx
git commit -m "feat: replace editorial tokens with Apple-style dark/light system"
```

---

### Task 2: Componente `Reveal` (scroll-reveal)

**Files:**
- Create: `src/components/Reveal.tsx`
- Create: `src/components/Reveal.module.css`

- [ ] **Step 1: Crear `src/components/Reveal.tsx`**

```tsx
'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import styles from './Reveal.module.css';

type RevealProps = {
    children: ReactNode;
    className?: string;
    delayMs?: number;
};

export default function Reveal({ children, className, delayMs = 0 }: RevealProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const node = ref.current;
        if (!node) return;

        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReducedMotion) {
            setVisible(true);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.15 }
        );

        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            className={`${styles.reveal} ${visible ? styles.visible : ''} ${className ?? ''}`}
            style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
        >
            {children}
        </div>
    );
}
```

- [ ] **Step 2: Crear `src/components/Reveal.module.css`**

```css
.reveal {
    opacity: 0;
    transform: translateY(24px);
    transition: opacity 0.55s ease-out, transform 0.55s ease-out;
}

.reveal.visible {
    opacity: 1;
    transform: translateY(0);
}
```

- [ ] **Step 3: Type-check**

```bash
npx tsc --noEmit
```

Expected: sin errores relacionados a `src/components/Reveal.tsx`.

- [ ] **Step 4: Commit**

```bash
git add src/components/Reveal.tsx src/components/Reveal.module.css
git commit -m "feat: add Reveal scroll-animation component"
```

---

### Task 3: Nuevos íconos para M.A.I.L.O

**Files:**
- Modify: `src/components/icons.tsx` (agregar 2 exports al final del archivo, sin tocar los 10 existentes)

- [ ] **Step 1: Agregar `IconMic` e `IconSparkle` al final de `src/components/icons.tsx`**

```tsx

export function IconMic({ className }: IconProps) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
            <rect x="9" y="2" width="6" height="12" rx="3" />
            <path d="M5 11a7 7 0 0 0 14 0" />
            <line x1="12" y1="18" x2="12" y2="22" />
            <line x1="8" y1="22" x2="16" y2="22" />
        </svg>
    );
}

export function IconSparkle({ className }: IconProps) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
            <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" />
            <path d="M19 3v3" />
            <path d="M17.5 4.5h3" />
        </svg>
    );
}
```

No modificar ninguno de los 10 íconos existentes (`IconCross`, `IconHourglass`, `IconTrendDown`, `IconScatter`, `IconGear`, `IconLayout`, `IconBolt`, `IconLink`, `IconShield`, `IconCheck`) — siguen usándose en las tareas siguientes.

- [ ] **Step 2: Type-check**

```bash
npx tsc --noEmit
```

Expected: sin errores.

- [ ] **Step 3: Commit**

```bash
git add src/components/icons.tsx
git commit -m "feat: add IconMic and IconSparkle for the M.A.I.L.O section"
```

---

### Task 4: Navbar (siempre oscura, sin lógica de scroll)

**Files:**
- Modify: `src/components/Navbar.tsx` (reemplazo completo)
- Modify: `src/components/Navbar.module.css` (reemplazo completo)

- [ ] **Step 1: Reemplazar `src/components/Navbar.tsx`**

```tsx
import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
    return (
        <nav className={styles.navbar}>
            <div className={`container ${styles.container}`}>
                <div className={styles.brand}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/images/1step-nobg.png" alt="" className={styles.icon} />
                    <div className={styles.logo}>1step</div>
                </div>
                <Link href="https://forms.gle/t9RpSoLcChZciZpUA" target="_blank" className={`pill-btn pill-btn-dark ${styles.cta}`}>
                    ¿Califico?
                </Link>
            </div>
        </nav>
    );
}
```

Nota: ya no es un client component — la navbar del rediseño anterior usaba `useState`/`useEffect` para cambiar de estado al hacer scroll (fondo transparente → semi-opaco). Acá la navbar es **siempre** oscura con blur, así que esa lógica ya no hace falta. El logo (`1step-nobg.png`) es un trazo blanco — como la navbar vuelve a ser oscura, se muestra tal cual, **sin** el `filter: invert(1)` que se le había agregado en el rediseño editorial (ese filtro era para que se viera sobre el fondo claro que tenía la navbar en ese momento).

- [ ] **Step 2: Reemplazar `src/components/Navbar.module.css`**

```css
.navbar {
    position: fixed;
    top: 0;
    width: 100%;
    z-index: 1000;
    padding: 1rem 0;
    background: rgba(0, 0, 0, 0.72);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.container {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.brand {
    display: flex;
    align-items: center;
    gap: 0.6rem;
}

.icon {
    width: 24px;
    height: 24px;
    object-fit: contain;
}

.logo {
    font-size: 1.1rem;
    font-weight: 600;
    color: var(--fg-on-dark);
}

.cta {
    font-size: 0.85rem;
    padding: 0.5rem 1.1rem;
}
```

- [ ] **Step 3: Type-check**

```bash
npx tsc --noEmit
```

Expected: sin errores.

- [ ] **Step 4: Verificación visual**

Con el dev server corriendo, abrir `http://localhost:3000` y confirmar: navbar negra con blur, fija, visible tanto al tope de la página como después de hacer scroll (sin cambiar de estado), logo en trazo blanco bien visible.

- [ ] **Step 5: Commit**

```bash
git add src/components/Navbar.tsx src/components/Navbar.module.css
git commit -m "feat: make navbar permanently dark with glass blur"
```

---

### Task 5: Hero (negro, copy nuevo, wave)

**Files:**
- Modify: `src/components/Hero.tsx` (reemplazo completo)
- Modify: `src/components/Hero.module.css` (reemplazo completo)

- [ ] **Step 1: Reemplazar `src/components/Hero.tsx`**

```tsx
import Link from 'next/link';
import styles from './Hero.module.css';
import Reveal from '@/components/Reveal';

export default function Hero() {
    return (
        <section className={`${styles.hero} section-dark`}>
            <div className={`container ${styles.inner}`}>
                <Reveal>
                    <span className="eyebrow eyebrow-dark">1step — tecnología operativa</span>
                    <h1 className={styles.title}>Tu operación.<br />Sin fricción.</h1>
                    <p className={styles.subtitle}>
                        Software a medida, automatizaciones y un asistente de IA propio para que tu negocio deje de perder tiempo en tareas manuales.
                    </p>
                    <Link href="https://forms.gle/t9RpSoLcChZciZpUA" target="_blank" className="pill-btn pill-btn-dark">
                        Ver si mi negocio califica →
                    </Link>
                </Reveal>
            </div>
            <svg className={styles.wave} viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0,50 C240,90 480,10 720,45 C960,80 1200,20 1440,50 L1440,100 L0,100 Z" fill="var(--bg-light)" />
            </svg>
        </section>
    );
}
```

Todo el copy anterior ("Eliminamos procesos manuales...", el pill badge "Resultados operativos en 30 días", la ilustración de triángulos) se elimina — reemplazado por el mensaje nuevo, sin promesa de 30 días.

- [ ] **Step 2: Reemplazar `src/components/Hero.module.css`**

```css
.hero {
    position: relative;
    min-height: 100vh;
    display: flex;
    align-items: center;
    padding-top: 100px;
    padding-bottom: 6rem;
    overflow: hidden;
}

.inner {
    max-width: 640px;
}

.title {
    margin: 0 0 1.5rem;
}

.subtitle {
    font-size: 1.15rem;
    color: var(--muted-on-dark);
    max-width: 480px;
    margin-bottom: 2.5rem;
    line-height: 1.6;
}

.wave {
    position: absolute;
    bottom: -1px;
    left: 0;
    width: 100%;
    height: 80px;
    display: block;
}
```

- [ ] **Step 3: Type-check**

```bash
npx tsc --noEmit
```

Expected: sin errores.

- [ ] **Step 4: Verificación visual**

Recargar `http://localhost:3000`. Confirmar: hero negro a pantalla completa, titular "Tu operación. Sin fricción." grande, botón pill verde, y un wave curvo en el borde inferior haciendo la transición hacia el fondo claro de la siguiente sección. El contenido debe aparecer con una animación sutil de fade+slide-up al cargar la página (Reveal se dispara apenas el hero entra en el viewport, que es inmediato al cargar).

- [ ] **Step 5: Commit**

```bash
git add src/components/Hero.tsx src/components/Hero.module.css
git commit -m "feat: rewrite hero with Apple-style black background and new copy"
```

---

### Task 6: Problem (tarjetas Apple, mismo contenido)

**Files:**
- Modify: `src/components/Problem.tsx` (reemplazo completo)
- Modify: `src/components/Problem.module.css` (reemplazo completo)

- [ ] **Step 1: Reemplazar `src/components/Problem.tsx`**

```tsx
import styles from './Problem.module.css';
import { IconCross, IconHourglass, IconTrendDown, IconScatter } from '@/components/icons';
import Reveal from '@/components/Reveal';

const points = [
    { icon: IconCross, text: 'Excel, WhatsApp y papel para gestionar todo' },
    { icon: IconHourglass, text: 'Horas perdidas en tareas repetitivas' },
    { icon: IconTrendDown, text: 'Decisiones a ciegas, sin datos reales' },
    { icon: IconScatter, text: 'Cada persona del equipo trabaja distinto' },
];

export default function Problem() {
    return (
        <section className="section">
            <div className="container">
                <Reveal>
                    <h2 className="text-center">¿Te suena familiar?</h2>
                </Reveal>
                <div className={`grid grid-4 ${styles.grid}`}>
                    {points.map((point, index) => {
                        const Icon = point.icon;
                        return (
                            <Reveal key={point.text} delayMs={index * 80}>
                                <div className={`card ${styles.card}`}>
                                    <Icon className={styles.icon} />
                                    <p className={styles.text}>{point.text}</p>
                                </div>
                            </Reveal>
                        );
                    })}
                </div>
                <Reveal>
                    <p className={`pull-quote text-center ${styles.closing}`}>Todo eso tiene un costo — todos los meses.</p>
                </Reveal>
            </div>
        </section>
    );
}
```

- [ ] **Step 2: Reemplazar `src/components/Problem.module.css`**

```css
.grid {
    margin-bottom: 3rem;
}

.card {
    padding: 2rem;
    text-align: left;
}

.icon {
    width: 26px;
    height: 26px;
    color: var(--accent-light);
    margin-bottom: 1rem;
}

.text {
    font-size: 1.05rem;
    font-weight: 500;
    line-height: 1.4;
}

.closing {
    color: var(--fg-on-light);
    max-width: 480px;
    margin: 0 auto;
}
```

- [ ] **Step 3: Type-check**

```bash
npx tsc --noEmit
```

Expected: sin errores.

- [ ] **Step 4: Verificación visual**

Recargar y bajar hasta "¿Te suena familiar?". Confirmar: 4 tarjetas blancas redondeadas con sombra en fila (desktop), cada una con ícono + frase, apareciendo con fade+slide-up escalonado al hacer scroll hasta ahí. Frase de cierre en negrita, sin cita en itálica (eso era del sistema editorial anterior).

- [ ] **Step 5: Commit**

```bash
git add src/components/Problem.tsx src/components/Problem.module.css
git commit -m "feat: restyle problem section as Apple-style reveal cards"
```

---

### Task 7: Included → "Servicios" (4 tarjetas incluyendo M.A.I.L.O)

**Files:**
- Modify: `src/components/Included.tsx` (reemplazo completo)
- Modify: `src/components/Included.module.css` (reemplazo completo)

El componente sigue llamándose `Included` (mismo archivo) pero su contenido pasa de "qué incluye el software a medida" a "qué servicios ofrece 1step en general" — incluye una tarjeta de M.A.I.L.O que enlaza (ancla `#mailo`) a la sección nueva de la Tarea 8.

- [ ] **Step 1: Reemplazar `src/components/Included.tsx`**

```tsx
import Link from 'next/link';
import styles from './Included.module.css';
import { IconGear, IconLayout, IconBolt } from '@/components/icons';
import Reveal from '@/components/Reveal';

const services = [
    { icon: IconGear, title: 'Software a medida', desc: 'Sistemas internos diseñados para tu operación. Sin plantillas, sin límites de alcance.' },
    { icon: IconLayout, title: 'Páginas web', desc: 'Sitios rápidos y bien construidos que representan tu marca como corresponde.' },
    { icon: IconBolt, title: 'Automatizaciones', desc: 'Conectamos tus herramientas para que el trabajo se haga solo.' },
];

export default function Included() {
    return (
        <section className="section">
            <div className="container">
                <Reveal>
                    <span className="eyebrow eyebrow-light text-center">Así lo resolvemos</span>
                    <h2 className="text-center">Qué hacemos</h2>
                </Reveal>
                <div className={`grid grid-4 ${styles.grid}`}>
                    {services.map((service, index) => {
                        const Icon = service.icon;
                        return (
                            <Reveal key={service.title} delayMs={index * 80}>
                                <div className={`card ${styles.card}`}>
                                    <Icon className={styles.icon} />
                                    <h3>{service.title}</h3>
                                    <p className="text-muted-light">{service.desc}</p>
                                </div>
                            </Reveal>
                        );
                    })}
                    <Reveal delayMs={services.length * 80}>
                        <Link href="#mailo" className={`card ${styles.card} ${styles.mailoCard}`}>
                            <span className={styles.mailoBadge}>Nuevo</span>
                            <h3>M.A.I.L.O</h3>
                            <p className={styles.mailoDesc}>Tu propio asistente de IA, entrenado con la información de tu empresa.</p>
                            <span className={styles.mailoLink}>Conocer M.A.I.L.O →</span>
                        </Link>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
```

- [ ] **Step 2: Reemplazar `src/components/Included.module.css`**

```css
.grid {
    max-width: 1100px;
    margin: 0 auto;
}

.card {
    padding: 2rem;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.icon {
    width: 26px;
    height: 26px;
    color: var(--accent-light);
    margin-bottom: 0.5rem;
}

.mailoCard {
    background: var(--fg-on-light);
    position: relative;
}

.mailoDesc {
    opacity: 0.7;
}

.mailoBadge {
    position: absolute;
    top: 1.25rem;
    right: 1.25rem;
    background: var(--accent-dark);
    color: #000;
    font-size: 0.7rem;
    font-weight: 700;
    padding: 0.2rem 0.6rem;
    border-radius: var(--radius-pill);
}

.mailoLink {
    margin-top: 0.5rem;
    font-weight: 600;
    color: var(--accent-dark);
}
```

Nota sobre `.mailoCard`: no fija `color` explícitamente — el `<h3>`, `.mailoDesc` y `.mailoLink` dentro heredan el color por la cascada normal de CSS. Como `.mailoCard` tiene fondo oscuro (`var(--fg-on-light)`, que es un gris casi negro) pero el `<div>` padre de toda la grilla no define un color oscuro, hay que confirmar visualmente en el Step 4 que el texto blanco por defecto (heredado en última instancia de `body { color: var(--fg-on-light) }`, que es oscuro) en realidad SÍ necesita un color explícito — **agregar `color: var(--fg-on-dark);` a `.mailoCard`** si al verificar visualmente el texto se ve oscuro sobre oscuro. (Se deja como paso de verificación explícito en el Step 4 porque depende de cómo cascadea `color` desde `body`, y es más seguro confirmarlo mirando el resultado real que asumirlo.)

- [ ] **Step 3: Type-check**

```bash
npx tsc --noEmit
```

Expected: sin errores.

- [ ] **Step 4: Verificación visual (incluye posible ajuste de contraste)**

Recargar y bajar hasta "Qué hacemos". Confirmar 4 tarjetas: Software a medida, Páginas web, Automatizaciones, y una tarjeta M.A.I.L.O con fondo oscuro distinto a las demás. **Mirar específicamente si el texto de la tarjeta M.A.I.L.O (título, descripción, "Conocer M.A.I.L.O →") se lee bien** — si el texto aparece oscuro sobre el fondo oscuro de esa tarjeta (ilegible), agregar esta línea a `.mailoCard` en `Included.module.css` y volver a verificar:

```css
.mailoCard {
    background: var(--fg-on-light);
    color: var(--fg-on-dark);
    position: relative;
}
```

Confirmar también que al hacer click en la tarjeta M.A.I.L.O, la página hace scroll hasta la sección de la Tarea 8 (que todavía no existe hasta completar esa tarea — por ahora el link simplemente no encuentra el ancla, es esperado).

- [ ] **Step 5: Commit**

```bash
git add src/components/Included.tsx src/components/Included.module.css
git commit -m "feat: turn included section into services overview with M.A.I.L.O teaser"
```

---

### Task 8: Sección nueva — M.A.I.L.O

**Files:**
- Create: `src/components/Mailo.tsx`
- Create: `src/components/Mailo.module.css`

La foto real del dispositivo ya está en el repo en `public/images/mailo-device.png` (agregada previamente).

- [ ] **Step 1: Crear `src/components/Mailo.tsx`**

```tsx
import Link from 'next/link';
import styles from './Mailo.module.css';
import { IconSparkle, IconBolt, IconMic } from '@/components/icons';
import Reveal from '@/components/Reveal';

const features = [
    { icon: IconSparkle, text: 'Entrenado con tu información' },
    { icon: IconBolt, text: 'Centraliza automatizaciones' },
    { icon: IconMic, text: 'Te ayuda a decidir' },
];

export default function Mailo() {
    return (
        <section id="mailo" className={`section section-dark ${styles.mailo}`}>
            <div className={`container ${styles.inner}`}>
                <Reveal className={styles.copy}>
                    <span className="eyebrow eyebrow-dark">Presentamos M.A.I.L.O</span>
                    <h2>El asistente que conoce tu empresa.</h2>
                    <p className={styles.body}>
                        M.A.I.L.O es un asistente de voz entrenado con la información real de tu negocio — sin alucinaciones, sin respuestas genéricas. Centraliza tus automatizaciones y te ayuda a tomar decisiones con datos, no con intuición.
                    </p>
                    <div className={styles.features}>
                        {features.map((feature) => {
                            const Icon = feature.icon;
                            return (
                                <div className={styles.feature} key={feature.text}>
                                    <Icon className={styles.featureIcon} />
                                    <span>{feature.text}</span>
                                </div>
                            );
                        })}
                    </div>
                    <div className={styles.pricing}>
                        <div>
                            <div className={styles.priceAmount}>USD 600</div>
                            <div className={styles.priceLabel}>hardware, pago único</div>
                        </div>
                        <div>
                            <div className={styles.priceAmount}>USD 30<span className={styles.per}>/mes</span></div>
                            <div className={styles.priceLabel}>suscripción</div>
                        </div>
                    </div>
                    <Link href="https://forms.gle/t9RpSoLcChZciZpUA" target="_blank" className="pill-btn pill-btn-dark">
                        Quiero saber más →
                    </Link>
                </Reveal>
                <Reveal delayMs={150} className={styles.imageWrap}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/images/mailo-device.png" alt="Dispositivo M.A.I.L.O montado en el techo, con aro de luz RGB" className={styles.image} />
                </Reveal>
            </div>
        </section>
    );
}
```

- [ ] **Step 2: Crear `src/components/Mailo.module.css`**

```css
.mailo {
    overflow: hidden;
}

.inner {
    display: grid;
    grid-template-columns: 1fr;
    gap: 3rem;
    align-items: center;
}

.copy {
    max-width: 520px;
}

.body {
    color: var(--muted-on-dark);
    font-size: 1.05rem;
    line-height: 1.6;
    margin: 1rem 0 2rem;
}

.features {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    margin-bottom: 2rem;
}

.feature {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    font-size: 0.95rem;
}

.featureIcon {
    width: 20px;
    height: 20px;
    color: var(--accent-dark);
    flex-shrink: 0;
}

.pricing {
    display: flex;
    gap: 2rem;
    margin-bottom: 2rem;
}

.priceAmount {
    font-size: 1.5rem;
    font-weight: 700;
}

.per {
    font-size: 0.9rem;
    font-weight: 400;
    color: var(--muted-on-dark);
}

.priceLabel {
    font-size: 0.85rem;
    color: var(--muted-on-dark);
    margin-top: 0.25rem;
}

.imageWrap {
    border-radius: var(--radius-card);
    overflow: hidden;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
}

.image {
    width: 100%;
    height: auto;
    display: block;
}

@media (min-width: 900px) {
    .inner {
        grid-template-columns: 1fr 1fr;
    }
}
```

- [ ] **Step 3: Type-check**

```bash
npx tsc --noEmit
```

Expected: sin errores.

- [ ] **Step 4: Esta sección todavía no aparece en la página**

`Mailo` no está importado en `src/app/page.tsx` todavía — eso pasa en la Tarea 12. No hay verificación visual posible en esta tarea (el componente existe pero no se renderiza en ningún lado hasta entonces). Es esperado — no es un bug.

- [ ] **Step 5: Commit**

```bash
git add src/components/Mailo.tsx src/components/Mailo.module.css
git commit -m "feat: add new M.A.I.L.O feature section"
```

---

### Task 9: ForWho (tarjetas Apple)

**Files:**
- Modify: `src/components/ForWho.tsx` (reemplazo completo)
- Modify: `src/components/ForWho.module.css` (reemplazo completo)

- [ ] **Step 1: Reemplazar `src/components/ForWho.tsx`**

```tsx
import styles from './ForWho.module.css';
import { IconCheck, IconCross } from '@/components/icons';
import Reveal from '@/components/Reveal';

export default function ForWho() {
    return (
        <section className="section">
            <div className={`container ${styles.split}`}>
                <Reveal>
                    <div className={`card ${styles.col}`}>
                        <h2>Es para:</h2>
                        <ul>
                            <li>
                                <IconCheck className={styles.checkIcon} />
                                Negocios de servicios que ya facturan
                            </li>
                        </ul>
                    </div>
                </Reveal>
                <Reveal delayMs={80}>
                    <div className={`card ${styles.col}`}>
                        <h2>No es para:</h2>
                        <ul>
                            <li><IconCross className={styles.crossIcon} />Emprendedores sin ingresos</li>
                            <li><IconCross className={styles.crossIcon} />Ideas sin operación real</li>
                            <li><IconCross className={styles.crossIcon} />Quien busca lo más barato</li>
                        </ul>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
```

- [ ] **Step 2: Reemplazar `src/components/ForWho.module.css`**

```css
.split {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
}

.col {
    padding: 2.5rem;
}

.col ul {
    list-style: none;
    margin-top: 1.5rem;
}

.col ul li {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 1rem;
    font-size: 1.05rem;
}

.checkIcon {
    width: 18px;
    height: 18px;
    color: var(--accent-light);
    flex-shrink: 0;
}

.crossIcon {
    width: 18px;
    height: 18px;
    color: var(--error);
    flex-shrink: 0;
}
```

- [ ] **Step 3: Type-check**

```bash
npx tsc --noEmit
```

Expected: sin errores.

- [ ] **Step 4: Verificación visual**

Recargar y bajar hasta "Es para / No es para". Confirmar: dos tarjetas blancas redondeadas con sombra (sin el borde lateral de color del rediseño anterior), con ícono check verde / cross rojo junto a cada ítem.

- [ ] **Step 5: Commit**

```bash
git add src/components/ForWho.tsx src/components/ForWho.module.css
git commit -m "feat: restyle for-who section as Apple-style cards"
```

---

### Task 10: Pricing (sin techo, tarjetas Apple)

**Files:**
- Modify: `src/components/Pricing.tsx` (reemplazo completo)
- Modify: `src/components/Pricing.module.css` (reemplazo completo)

- [ ] **Step 1: Reemplazar `src/components/Pricing.tsx`**

```tsx
import styles from './Pricing.module.css';
import Reveal from '@/components/Reveal';

export default function Pricing() {
    return (
        <section className="section">
            <div className="container">
                <Reveal>
                    <h2 className="text-center">Precio del software a medida</h2>
                </Reveal>
                <div className={styles.cols}>
                    <Reveal>
                        <div className={`card ${styles.col}`}>
                            <h3>Implementación</h3>
                            <p className={styles.amount}>Desde USD 3.000</p>
                            <p className="text-muted-light">Pago único · el alcance define el total, sin techo fijo</p>
                        </div>
                    </Reveal>
                    <Reveal delayMs={80}>
                        <div className={`card ${styles.col}`}>
                            <h3>Mantenimiento</h3>
                            <p className={styles.amount}>USD 300 – 500<span className={styles.per}> / mes</span></p>
                        </div>
                    </Reveal>
                </div>
                <Reveal>
                    <p className={`pull-quote text-center ${styles.guarantee}`}>Si no genera ahorro o mejora operativa, no avanzamos.</p>
                </Reveal>
            </div>
        </section>
    );
}
```

Nota: el precio de M.A.I.L.O (USD 600 + USD 30/mes) **no** se repite acá — ya se muestra en su propia sección (Tarea 8), que tiene un modelo de precio distinto (hardware + suscripción vs. proyecto + mantenimiento). Esta sección queda enfocada solo en software a medida.

- [ ] **Step 2: Reemplazar `src/components/Pricing.module.css`**

```css
.cols {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: 2rem;
    max-width: 760px;
    margin: 0 auto 3rem;
}

.col {
    padding: 2.5rem;
    text-align: center;
}

.amount {
    font-size: 1.75rem;
    font-weight: 700;
    margin: 1rem 0;
}

.per {
    font-size: 1rem;
    font-weight: 400;
    color: var(--muted-on-light);
}

.guarantee {
    max-width: 520px;
    margin: 0 auto;
}
```

- [ ] **Step 3: Type-check**

```bash
npx tsc --noEmit
```

Expected: sin errores.

- [ ] **Step 4: Verificación visual**

Recargar y bajar hasta "Precio del software a medida". Confirmar: dice "Desde USD 3.000" (no "3.000 – 5.000"), con la aclaración "sin techo fijo" debajo. Mantenimiento sigue en USD 300–500/mes. Sin mención de M.A.I.L.O acá.

- [ ] **Step 5: Commit**

```bash
git add src/components/Pricing.tsx src/components/Pricing.module.css
git commit -m "feat: update pricing copy to remove implementation price ceiling"
```

---

### Task 11: Footer (botón pill)

**Files:**
- Modify: `src/components/Footer.tsx` (reemplazo completo)
- Modify: `src/components/Footer.module.css` (reemplazo completo)

- [ ] **Step 1: Reemplazar `src/components/Footer.tsx`**

```tsx
import Link from 'next/link';
import styles from './Footer.module.css';
import Reveal from '@/components/Reveal';

export default function Footer() {
    return (
        <footer id="califica" className={styles.footer}>
            <div className="container text-center">
                <Reveal>
                    <Link href="https://forms.gle/t9RpSoLcChZciZpUA" target="_blank" className="pill-btn pill-btn-light">
                        Ver si mi negocio califica →
                    </Link>
                    <p className={styles.copy}>© 2025 1step.</p>
                </Reveal>
            </div>
        </footer>
    );
}
```

- [ ] **Step 2: Reemplazar `src/components/Footer.module.css`**

```css
.footer {
    padding: 6rem 0 3rem;
    border-top: 1px solid var(--border-light);
}

.copy {
    margin-top: 2rem;
    color: var(--muted-on-light);
    font-size: 0.8rem;
}
```

- [ ] **Step 3: Type-check**

```bash
npx tsc --noEmit
```

Expected: sin errores.

- [ ] **Step 4: Verificación visual**

Recargar y bajar hasta el final. Confirmar: botón pill verde sólido (no el link subrayado del rediseño anterior), copyright chico debajo.

- [ ] **Step 5: Commit**

```bash
git add src/components/Footer.tsx src/components/Footer.module.css
git commit -m "feat: restyle footer CTA as solid pill button"
```

---

### Task 12: Conectar todo — page.tsx, borrar Solution e illustrations, QA final

**Files:**
- Modify: `src/app/page.tsx` (reemplazo completo)
- Delete: `src/components/Solution.tsx`
- Delete: `src/components/Solution.module.css`
- Delete: `src/components/illustrations.tsx`

- [ ] **Step 1: Reemplazar `src/app/page.tsx`**

```tsx
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Included from "@/components/Included";
import Mailo from "@/components/Mailo";
import ForWho from "@/components/ForWho";
import Pricing from "@/components/Pricing";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Problem />
      <Included />
      <Mailo />
      <ForWho />
      <Pricing />
      <Footer />
    </main>
  );
}
```

- [ ] **Step 2: Confirmar que nada más referencia `Solution` o `illustrations`**

```bash
grep -rn "components/Solution\|components/illustrations\|HeroIllustration\|SolutionIllustration" src
```

Expected: sin resultados.

- [ ] **Step 3: Borrar los archivos huérfanos**

```bash
git rm src/components/Solution.tsx src/components/Solution.module.css src/components/illustrations.tsx
```

- [ ] **Step 4: Type-check y build completo**

```bash
npx tsc --noEmit
node_modules/.bin/next build
```

Expected: ambos sin errores. Warnings de ESLint preexistentes (`@next/next/no-img-element`) no son bloqueantes.

- [ ] **Step 5: QA visual completa — desktop y mobile**

Con el dev server corriendo, recorrer las 8 secciones (`Navbar, Hero, Problem, Included/Servicios, Mailo, ForWho, Pricing, Footer`) en:
- Desktop (~1280px)
- Mobile (~375px, devtools)

Confirmar en ambos anchos:
- El orden de secciones es el correcto (Servicios antes que M.A.I.L.O, M.A.I.L.O antes que ForWho).
- El link "Conocer M.A.I.L.O →" de la tarjeta en Servicios hace scroll hasta la sección M.A.I.L.O (ahora que existe).
- La foto de M.A.I.L.O carga y se ve bien recortada dentro de su tarjeta redondeada, sin desbordar en mobile.
- Cada sección aparece con la animación de scroll-reveal al bajar (fade + slide-up), sin re-dispararse si se sube y se baja de nuevo.
- No queda ningún rastro visual del sistema editorial anterior (sin serif, sin itálicas, sin links subrayados como CTA, sin fondo papel).
- No aparece la palabra "30 días" en ningún lado de la página.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "chore: wire up new page structure and remove retired Solution/illustrations code"
```

---

## Spec Coverage Checklist (autorrevisión)

- Paleta negro/blanco + acentos verdes con contraste diferenciado por superficie → Task 1 ✅
- Tipografía nativa del sistema, sin Google Fonts → Task 1 ✅
- `data-color` del widget actualizado, metadata sin "30 días" → Task 1 ✅
- Scroll-reveal (`Reveal`, `IntersectionObserver`, respeta `prefers-reduced-motion`) → Task 2 ✅
- Navbar siempre oscura, sin lógica de estado por scroll → Task 4 ✅
- Hero sin promesa de 30 días, wave de transición → Task 5 ✅
- Problem restyleado, mismos pain points → Task 6 ✅
- Servicios (4): software a medida, páginas web, automatizaciones, M.A.I.L.O (teaser + link) → Task 7 ✅
- Sección M.A.I.L.O nueva con foto real, features, precio → Task 8 ✅
- ForWho restyleado → Task 9 ✅
- Pricing sin techo de precio, sin mención de 30 días, sin duplicar precio de M.A.I.L.O → Task 10 ✅
- Footer con botón pill → Task 11 ✅
- Solution eliminado, illustrations.tsx eliminado, page.tsx reordenado → Task 12 ✅

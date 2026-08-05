# Rediseño Editorial de la Landing de 1step — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reemplazar el lenguaje visual actual de la landing (navy oscuro, azul saturado, gradientes, glow, emojis como iconos) por un sistema editorial/minimalista (papel claro, serif+sans, acento verde bosque, iconografía de línea propia, ilustración SVG abstracta), sin tocar copy ni estructura de secciones.

**Architecture:** Cambios puramente presentacionales sobre un proyecto Next.js 16 (App Router) ya existente. Se centralizan los tokens de color/tipografía en `globals.css` y las fuentes en `layout.tsx`, se agregan dos módulos nuevos reutilizables (`icons.tsx`, `illustrations.tsx`), y se actualiza cada componente de sección (TSX + su CSS module) para consumir el nuevo sistema. No hay lógica de negocio nueva.

**Tech Stack:** Next.js 16 / React 19 / TypeScript / CSS Modules / `next/font/google` (Newsreader, Public Sans). El proyecto no tiene ningún framework de testing instalado (`package.json` solo define `dev`, `build`, `start`, `lint`) — por eso cada tarea reemplaza el paso clásico "run failing test" por **type-check** (`npx tsc --noEmit`) más una **verificación visual puntual** en el dev server, en vez de inventar tests automatizados para cambios puramente de estilo.

---

## Antes de empezar

- [ ] **Levantar el dev server una sola vez, en background, para usarlo durante todas las tareas**

```bash
npm run dev
```

Expected: log `Ready` y servidor escuchando en `http://localhost:3000`. Dejalo corriendo en una terminal aparte / en background durante todo el plan — cada tarea de abajo asume que ya está corriendo y solo pide recargar la página.

---

### Task 1: Tokens de diseño y fuentes (fundación)

**Files:**
- Modify: `src/app/globals.css` (reemplazo completo)
- Modify: `src/app/layout.tsx:1-28`

- [ ] **Step 1: Reemplazar `src/app/globals.css` completo**

```css
:root {
  --background: #F4F1EC;
  /* Papel crudo */
  --background-alt: #EDE8DD;
  /* Un tono más oscuro, para secciones alternas */
  --foreground: #14140F;
  /* Casi negro cálido */
  --primary: #2F5D45;
  /* Verde bosque */
  --primary-hover: #254A38;
  --muted: #7A7566;
  /* Gris cálido */
  --border: #DDD6C7;
  --success: #2F5D45;
  --error: #8B4A3A;
  /* Terracota apagado */

  --font-sans: var(--font-public-sans), Arial, sans-serif;
  --font-serif: var(--font-newsreader), Georgia, serif;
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
  background-color: var(--background);
  color: var(--foreground);
  font-family: var(--font-sans);
  scroll-behavior: smooth;
}

a {
  color: inherit;
  text-decoration: none;
}

/* Utilities */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

.section {
  padding: 7rem 0 6rem;
}

.section-alt {
  background: var(--background-alt);
}

.link-action {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-family: var(--font-sans);
  font-weight: 600;
  color: var(--primary);
  border-bottom: 1px solid var(--primary);
  padding-bottom: 2px;
  transition: gap 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

.link-action:hover {
  gap: 0.65rem;
  color: var(--primary-hover);
  border-color: var(--primary-hover);
}

.eyebrow {
  display: block;
  font-family: var(--font-sans);
  font-size: 0.75rem;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--muted);
  font-weight: 600;
  margin-bottom: 1rem;
}

h1,
h2,
h3,
h4,
h5,
h6 {
  color: var(--foreground);
  font-family: var(--font-serif);
  font-weight: 500;
  letter-spacing: -0.01em;
}

h1 {
  font-size: 3.25rem;
  line-height: 1.15;
  font-weight: 500;
}

h2 {
  font-size: 2.25rem;
  font-weight: 500;
  margin-bottom: 2rem;
}

h3 {
  font-size: 1.375rem;
  font-weight: 500;
}

.accent-italic {
  font-style: italic;
  color: var(--primary);
}

.text-muted {
  color: var(--muted);
}

.text-center {
  text-align: center;
}

.grid {
  display: grid;
  gap: 2rem;
}

.grid-2 {
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
}

.grid-3 {
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
}

.pull-quote {
  border-left: 2px solid var(--primary);
  padding-left: 1.5rem;
  font-family: var(--font-serif);
  font-style: italic;
  font-size: 1.375rem;
  line-height: 1.5;
}
```

Nota: se elimina `.btn`/`.btn-primary`/`.btn-secondary` — todos los CTAs pasan a usar `.link-action` (se actualiza en las tareas de Navbar/Hero/Footer más abajo, así que hasta terminar este Task 1 el build va a fallar por clases faltantes; eso es esperado y se resuelve en las tareas siguientes).

- [ ] **Step 2: Actualizar `src/app/layout.tsx` para cargar Newsreader + Public Sans en vez de Inter**

```tsx
import type { Metadata } from "next";
import { Newsreader, Public_Sans } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  style: ["normal", "italic"],
});

const publicSans = Public_Sans({
  subsets: ["latin"],
  variable: "--font-public-sans",
});

export const metadata: Metadata = {
  title: "1step | Software Operativo a Medida",
  description: "Eliminamos procesos manuales en negocios de servicios en 30 días. Software operativo a medida que ahorra tiempo y dinero.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${newsreader.variable} ${publicSans.variable}`}>
        {children}
        <Script src="https://forja-starter-e30c16.1stepcontacto.workers.dev/widget.js"
        data-color="#2f5d45"
        strategy="afterInteractive" />
      </body>
    </html>
  );
}
```

Nota: `data-color` del widget externo se actualiza de `#3b82f6` (azul viejo) a `#2f5d45` (verde nuevo) para que el widget de chat no desentone con la nueva paleta.

- [ ] **Step 3: Type-check (se esperan errores — es esperado en este punto)**

```bash
npx tsc --noEmit
```

Expected: sin errores de TypeScript (los componentes todavía compilan porque siguen usando clases CSS que ya no existen, pero eso no es un error de *tipos* — solo se notará visualmente roto hasta el Task 4+). Si `tsc` reporta un error real (no relacionado a clases CSS faltantes), corregilo antes de continuar.

- [ ] **Step 4: Commit**

```bash
git add src/app/globals.css src/app/layout.tsx
git commit -m "feat: switch design tokens to editorial palette and swap fonts"
```

---

### Task 2: Set de iconos de línea

**Files:**
- Create: `src/components/icons.tsx`

- [ ] **Step 1: Crear el archivo con los 10 glifos usados en las secciones**

```tsx
type IconProps = {
    className?: string;
};

export function IconCross({ className }: IconProps) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className={className}>
            <line x1="6" y1="6" x2="18" y2="18" />
            <line x1="18" y1="6" x2="6" y2="18" />
        </svg>
    );
}

export function IconHourglass({ className }: IconProps) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="M6 3h12L7 21h10L6 3z" />
        </svg>
    );
}

export function IconTrendDown({ className }: IconProps) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <polyline points="4,6 10,14 14,10 20,18" />
            <polyline points="14,18 20,18 20,12" />
        </svg>
    );
}

export function IconScatter({ className }: IconProps) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
            <circle cx="5" cy="6" r="1.4" />
            <circle cx="14" cy="4" r="1.4" />
            <circle cx="19" cy="10" r="1.4" />
            <circle cx="6" cy="15" r="1.4" />
            <circle cx="13" cy="18" r="1.4" />
            <circle cx="18" cy="16" r="1.4" />
        </svg>
    );
}

export function IconGear({ className }: IconProps) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className={className}>
            <circle cx="12" cy="12" r="4" />
            <line x1="12" y1="2" x2="12" y2="5" />
            <line x1="12" y1="19" x2="12" y2="22" />
            <line x1="2" y1="12" x2="5" y2="12" />
            <line x1="19" y1="12" x2="22" y2="12" />
            <line x1="5.6" y1="5.6" x2="7.8" y2="7.8" />
            <line x1="16.2" y1="16.2" x2="18.4" y2="18.4" />
            <line x1="5.6" y1="18.4" x2="7.8" y2="16.2" />
            <line x1="16.2" y1="7.8" x2="18.4" y2="5.6" />
        </svg>
    );
}

export function IconLayout({ className }: IconProps) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <rect x="3.5" y="4" width="17" height="16" rx="1.5" />
            <line x1="3.5" y1="9" x2="20.5" y2="9" />
        </svg>
    );
}

export function IconBolt({ className }: IconProps) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <polygon points="13,2 4,14 11,14 10,22 20,9 13,9" />
        </svg>
    );
}

export function IconLink({ className }: IconProps) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="M9 15l6-6" />
            <path d="M8 17a4 4 0 0 1 0-6l2-2a4 4 0 0 1 6 0" />
            <path d="M16 9a4 4 0 0 1 0 6l-2 2a4 4 0 0 1-6 0" />
        </svg>
    );
}

export function IconShield({ className }: IconProps) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="M12 3l7 3v6c0 5-3.5 8-7 9-3.5-1-7-4-7-9V6z" />
        </svg>
    );
}

export function IconCheck({ className }: IconProps) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <polyline points="4,13 9,18 20,6" />
        </svg>
    );
}
```

- [ ] **Step 2: Type-check**

```bash
npx tsc --noEmit
```

Expected: sin errores nuevos relacionados a `src/components/icons.tsx`.

- [ ] **Step 3: Commit**

```bash
git add src/components/icons.tsx
git commit -m "feat: add hand-drawn line icon set to replace emoji icons"
```

---

### Task 3: Ilustración SVG abstracta (reemplaza los screenshots)

**Files:**
- Create: `src/components/illustrations.tsx`

- [ ] **Step 1: Crear las dos variantes usadas en Hero y Solution**

```tsx
type IllustrationProps = {
    className?: string;
};

export function HeroIllustration({ className }: IllustrationProps) {
    return (
        <svg viewBox="0 0 480 420" fill="none" className={className} aria-hidden="true">
            <polygon points="240,40 330,220 150,220" stroke="#2F5D45" strokeWidth="1.5" />
            <polygon points="130,200 210,380 50,380" stroke="#14140F" strokeWidth="1.5" strokeOpacity="0.35" />
            <polygon points="350,200 430,380 270,380" stroke="#14140F" strokeWidth="1.5" strokeOpacity="0.35" />
        </svg>
    );
}

export function SolutionIllustration({ className }: IllustrationProps) {
    return (
        <svg viewBox="0 0 480 420" fill="none" className={className} aria-hidden="true">
            <polygon points="90,60 230,60 160,190" stroke="#14140F" strokeWidth="1.5" strokeOpacity="0.35" />
            <polygon points="270,120 420,120 345,270" stroke="#2F5D45" strokeWidth="1.5" />
            <polygon points="150,230 300,230 225,370" stroke="#14140F" strokeWidth="1.5" strokeOpacity="0.35" />
        </svg>
    );
}
```

Ambas son variantes de la misma familia visual (triángulos de línea, eco del isotipo de 1step) pero con composición distinta para que Hero y Solution no se vean idénticas.

- [ ] **Step 2: Type-check**

```bash
npx tsc --noEmit
```

Expected: sin errores nuevos relacionados a `src/components/illustrations.tsx`.

- [ ] **Step 3: Commit**

```bash
git add src/components/illustrations.tsx
git commit -m "feat: add abstract SVG illustrations to replace product screenshots"
```

---

### Task 4: Navbar

**Files:**
- Modify: `src/components/Navbar.tsx` (reemplazo completo)
- Modify: `src/components/Navbar.module.css` (reemplazo completo)

**Nota importante:** el logo `public/images/1step-nobg.png` es un trazo **blanco** sobre fondo transparente. Sobre el navy oscuro actual se ve bien, pero sobre el nuevo fondo papel claro sería invisible. Se corrige con `filter: invert(1)` para que el trazo se vea en tinta oscura.

- [ ] **Step 1: Reemplazar `src/components/Navbar.tsx`**

```tsx
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
            <div className={`container ${styles.container}`}>
                <div className={styles.brand}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/images/1step-nobg.png" alt="" className={styles.icon} />
                    <div className={styles.logo}>1step</div>
                </div>
                <Link href="https://forms.gle/t9RpSoLcChZciZpUA" target="_blank" className={`link-action ${styles.cta}`}>
                    ¿Califico? →
                </Link>
            </div>
        </nav>
    );
}
```

- [ ] **Step 2: Reemplazar `src/components/Navbar.module.css`**

```css
.navbar {
    position: fixed;
    top: 0;
    width: 100%;
    z-index: 1000;
    padding: 1.5rem 0;
    background: transparent;
    border-bottom: 1px solid transparent;
    transition: border-color 0.2s ease, padding 0.2s ease, background 0.2s ease;
}

.navbar.scrolled {
    border-bottom: 1px solid var(--border);
    padding: 1rem 0;
    background: rgba(244, 241, 236, 0.9);
}

.container {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.brand {
    display: flex;
    align-items: center;
    gap: 0.75rem;
}

.icon {
    width: 28px;
    height: 28px;
    object-fit: contain;
    filter: invert(1);
}

.logo {
    font-family: var(--font-serif);
    font-size: 1.375rem;
    font-weight: 500;
    color: var(--foreground);
}

.cta {
    font-size: 0.9rem;
}
```

- [ ] **Step 3: Type-check**

```bash
npx tsc --noEmit
```

Expected: sin errores.

- [ ] **Step 4: Verificación visual**

Abrir `http://localhost:3000` y confirmar: navbar transparente sobre el fondo papel al tope de la página, el isotipo se ve en tinta oscura (no invisible), y al scrollear aparece un borde inferior fino con fondo semitransparente.

- [ ] **Step 5: Commit**

```bash
git add src/components/Navbar.tsx src/components/Navbar.module.css
git commit -m "feat: redesign navbar as transparent bar with scroll-aware border"
```

---

### Task 5: Hero

**Files:**
- Modify: `src/components/Hero.tsx` (reemplazo completo)
- Modify: `src/components/Hero.module.css` (reemplazo completo)

- [ ] **Step 1: Reemplazar `src/components/Hero.tsx`**

```tsx
import Link from 'next/link';
import styles from './Hero.module.css';
import { HeroIllustration } from '@/components/illustrations';

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={`container ${styles.inner}`}>
                <div className={styles.copy}>
                    <span className="eyebrow">Software operativo</span>
                    <h1 className={styles.title}>
                        Eliminamos procesos manuales en <span className="accent-italic">negocios de servicios</span>
                    </h1>
                    <p className={styles.subtitle}>
                        Construimos software operativo a medida que ahorra tiempo y dinero.<br />
                        <span className="text-muted">Sin agencias. Sin humo. Sin contratos largos.</span>
                    </p>
                    <Link href="https://forms.gle/t9RpSoLcChZciZpUA" target="_blank" className="link-action">
                        Ver si mi negocio califica →
                    </Link>
                </div>
                <HeroIllustration className={styles.illustration} />
            </div>
        </section>
    );
}
```

- [ ] **Step 2: Reemplazar `src/components/Hero.module.css`**

```css
.hero {
    position: relative;
    min-height: 100vh;
    display: flex;
    align-items: center;
    padding-top: 140px;
    padding-bottom: 4rem;
}

.inner {
    display: grid;
    grid-template-columns: 1fr;
    gap: 3rem;
    align-items: center;
}

.copy {
    max-width: 560px;
}

.title {
    margin-bottom: 1.5rem;
}

.subtitle {
    font-size: 1.15rem;
    margin-bottom: 2.5rem;
    line-height: 1.6;
}

.illustration {
    width: 100%;
    max-width: 420px;
    margin: 0 auto;
}

@media (min-width: 900px) {
    .inner {
        grid-template-columns: 3fr 2fr;
    }

    .illustration {
        margin: 0;
    }
}
```

Se elimina todo lo anterior: `.pill`, `.highlight` con gradiente, `.muted`, `.actions`, `.glow`, `@keyframes float` — ninguno se usa en el nuevo diseño.

- [ ] **Step 3: Type-check**

```bash
npx tsc --noEmit
```

Expected: sin errores.

- [ ] **Step 4: Verificación visual**

Recargar `http://localhost:3000`. Confirmar: sin pill badge, sin glow azul, sin animación flotante; la ilustración de triángulos aparece al lado (desktop) o debajo (mobile) del texto; el CTA es un link subrayado, no un botón sólido.

- [ ] **Step 5: Commit**

```bash
git add src/components/Hero.tsx src/components/Hero.module.css
git commit -m "feat: redesign hero with editorial typography and abstract illustration"
```

---

### Task 6: Problem

**Files:**
- Modify: `src/components/Problem.tsx` (reemplazo completo)
- Modify: `src/components/Problem.module.css` (reemplazo completo)

- [ ] **Step 1: Reemplazar `src/components/Problem.tsx`**

```tsx
import styles from './Problem.module.css';
import { IconCross, IconHourglass, IconTrendDown, IconScatter } from '@/components/icons';

export default function Problem() {
    return (
        <section className="section">
            <div className="container">
                <h2 className="text-center">¿Te pasa esto?</h2>
                <div className={styles.list}>
                    <div className={styles.row}>
                        <IconCross className={styles.icon} />
                        <h3>Usás Excel, WhatsApp y papel para todo</h3>
                    </div>
                    <div className={styles.row}>
                        <IconHourglass className={styles.icon} />
                        <h3>Perdés horas en tareas repetitivas</h3>
                    </div>
                    <div className={styles.row}>
                        <IconTrendDown className={styles.icon} />
                        <h3>No tenés datos claros para decidir</h3>
                    </div>
                    <div className={styles.row}>
                        <IconScatter className={styles.icon} />
                        <h3>Cada empleado trabaja a su manera</h3>
                    </div>
                </div>
                <p className={`pull-quote ${styles.painPoint}`}>
                    Esto no escala y te cuesta plata todos los meses.
                </p>
            </div>
        </section>
    );
}
```

- [ ] **Step 2: Reemplazar `src/components/Problem.module.css`**

```css
.list {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    border-top: 1px solid var(--border);
}

.row {
    display: flex;
    align-items: center;
    gap: 1.25rem;
    padding: 1.75rem 0.5rem;
    border-bottom: 1px solid var(--border);
}

.icon {
    width: 24px;
    height: 24px;
    color: var(--primary);
    flex-shrink: 0;
}

.painPoint {
    margin-top: 3rem;
    max-width: 560px;
    margin-left: auto;
    margin-right: auto;
}
```

- [ ] **Step 3: Type-check**

```bash
npx tsc --noEmit
```

Expected: sin errores.

- [ ] **Step 4: Verificación visual**

Recargar la página y bajar hasta "¿Te pasa esto?". Confirmar: sin emojis, cada fila tiene un glifo de línea a la izquierda, y la frase final es una cita en itálica con borde izquierdo verde (sin el 👉).

- [ ] **Step 5: Commit**

```bash
git add src/components/Problem.tsx src/components/Problem.module.css
git commit -m "feat: redesign problem section with line icons and pull-quote"
```

---

### Task 7: Solution

**Files:**
- Modify: `src/components/Solution.tsx` (reemplazo completo)
- Modify: `src/components/Solution.module.css` (reemplazo completo)
- Delete: `public/images/automation.png` (queda huérfano después de este task — se borra en el Task 12 de limpieza, no acá, para no romper el build si algo más lo referenciara)

- [ ] **Step 1: Reemplazar `src/components/Solution.tsx`**

```tsx
import styles from './Solution.module.css';
import { SolutionIllustration } from '@/components/illustrations';
import { IconCheck } from '@/components/icons';

export default function Solution() {
    return (
        <section className={`section section-alt ${styles.solution}`}>
            <div className="container">
                <h2 className="text-center">Qué hace 1step</h2>
                <p className="text-center text-muted" style={{ fontSize: '1.15rem', marginBottom: '3rem' }}>
                    Construimos un sistema interno a medida que:
                </p>

                <div className={styles.contentGrid}>
                    <SolutionIllustration className={styles.illustration} />
                    <ul className={styles.features}>
                        <li className={styles.featureItem}>
                            <IconCheck className={styles.check} />
                            <h3>Centraliza toda tu operación</h3>
                        </li>
                        <li className={styles.featureItem}>
                            <IconCheck className={styles.check} />
                            <h3>Automatiza tareas repetitivas</h3>
                        </li>
                        <li className={styles.featureItem}>
                            <IconCheck className={styles.check} />
                            <h3>Reduce errores humanos</h3>
                        </li>
                        <li className={styles.featureItem}>
                            <IconCheck className={styles.check} />
                            <h3>Te devuelve control y datos reales</h3>
                        </li>
                    </ul>
                </div>
                <p className={styles.highlight}>Todo en 30 días.</p>
            </div>
        </section>
    );
}
```

- [ ] **Step 2: Reemplazar `src/components/Solution.module.css`**

```css
.solution {
    border-top: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
}

.contentGrid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 3rem;
    align-items: center;
}

.illustration {
    width: 100%;
    max-width: 360px;
    margin: 0 auto;
}

.features {
    list-style: none;
    width: 100%;
}

.featureItem {
    display: flex;
    align-items: center;
    gap: 1.25rem;
    padding: 1.25rem 0;
    border-bottom: 1px solid var(--border);
}

.featureItem:first-child {
    border-top: 1px solid var(--border);
}

.check {
    width: 20px;
    height: 20px;
    color: var(--primary);
    flex-shrink: 0;
}

.highlight {
    text-align: center;
    margin-top: 3rem;
    font-family: var(--font-serif);
    font-style: italic;
    font-size: 2rem;
    color: var(--primary);
}

@media (min-width: 900px) {
    .contentGrid {
        grid-template-columns: 2fr 3fr;
    }
}
```

- [ ] **Step 3: Type-check**

```bash
npx tsc --noEmit
```

Expected: sin errores.

- [ ] **Step 4: Verificación visual**

Recargar y bajar hasta "Qué hace 1step". Confirmar: ya no aparece el screenshot `automation.png`, en su lugar la ilustración de triángulos; el checklist usa el glifo check en vez de ✅, sin cards con fondo/sombra; "Todo en 30 días" es una frase itálica grande sin caja de gradiente.

- [ ] **Step 5: Commit**

```bash
git add src/components/Solution.tsx src/components/Solution.module.css
git commit -m "feat: redesign solution section with checklist and swap product screenshot for illustration"
```

---

### Task 8: Included

**Files:**
- Modify: `src/components/Included.tsx` (reemplazo completo)
- Modify: `src/components/Included.module.css` (reemplazo completo)

- [ ] **Step 1: Reemplazar `src/components/Included.tsx`**

```tsx
import styles from './Included.module.css';
import { IconGear, IconLayout, IconBolt, IconLink, IconShield } from '@/components/icons';

const items = [
    { icon: IconGear, title: 'Backend propio', desc: 'No usamos plantillas.' },
    { icon: IconLayout, title: 'Frontend simple', desc: 'Diseño usable y limpio.' },
    { icon: IconBolt, title: 'Automatizaciones', desc: 'Reales y efectivas.' },
    { icon: IconLink, title: 'Integraciones', desc: 'Conectamos lo necesario.' },
    { icon: IconShield, title: 'Soporte y mantenimiento', desc: 'Garantía de funcionamiento.' },
];

export default function Included() {
    return (
        <section className="section">
            <div className="container">
                <h2 className="text-center">Qué incluye</h2>
                <div className={styles.list}>
                    {items.map((item, index) => {
                        const Icon = item.icon;
                        return (
                            <div className={styles.row} key={item.title}>
                                <span className={styles.number}>{String(index + 1).padStart(2, '0')}</span>
                                <Icon className={styles.icon} />
                                <div>
                                    <h3>{item.title}</h3>
                                    <p className="text-muted">{item.desc}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
```

- [ ] **Step 2: Reemplazar `src/components/Included.module.css`**

```css
.list {
    max-width: 760px;
    margin: 0 auto;
    border-top: 1px solid var(--border);
}

.row {
    display: flex;
    align-items: center;
    gap: 1.5rem;
    padding: 1.75rem 0;
    border-bottom: 1px solid var(--border);
}

.number {
    font-family: var(--font-serif);
    font-style: italic;
    font-size: 1.25rem;
    color: var(--muted);
    width: 2.5rem;
    flex-shrink: 0;
}

.icon {
    width: 22px;
    height: 22px;
    color: var(--primary);
    flex-shrink: 0;
}

.row h3 {
    margin-bottom: 0.25rem;
}
```

- [ ] **Step 3: Type-check**

```bash
npx tsc --noEmit
```

Expected: sin errores.

- [ ] **Step 4: Verificación visual**

Recargar y bajar hasta "Qué incluye". Confirmar: ya no es un bento grid con cards y emojis, sino una lista numerada (01-05) con glifo de línea, separada por líneas finas, sin sombras ni bordes de card.

- [ ] **Step 5: Commit**

```bash
git add src/components/Included.tsx src/components/Included.module.css
git commit -m "feat: redesign included section as numbered editorial list"
```

---

### Task 9: ForWho

**Files:**
- Modify: `src/components/ForWho.tsx` (reemplazo completo)
- Modify: `src/components/ForWho.module.css` (reemplazo completo)

- [ ] **Step 1: Reemplazar `src/components/ForWho.tsx`**

```tsx
import styles from './ForWho.module.css';
import { IconCheck, IconCross } from '@/components/icons';

export default function ForWho() {
    return (
        <section className="section">
            <div className={`container ${styles.split}`}>
                <div className={`${styles.col} ${styles.isFor}`}>
                    <h2>Es para:</h2>
                    <ul>
                        <li>
                            <IconCheck className={styles.checkIcon} />
                            Negocios de servicios que ya facturan
                        </li>
                    </ul>
                </div>
                <div className={`${styles.col} ${styles.notFor}`}>
                    <h2>No es para:</h2>
                    <ul>
                        <li>
                            <IconCross className={styles.crossIcon} />
                            Emprendedores sin ingresos
                        </li>
                        <li>
                            <IconCross className={styles.crossIcon} />
                            Ideas sin operación real
                        </li>
                        <li>
                            <IconCross className={styles.crossIcon} />
                            Quien busca lo más barato
                        </li>
                    </ul>
                </div>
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
    border: 1px solid var(--border);
}

.isFor {
    border-left: 2px solid var(--primary);
}

.notFor {
    border-left: 2px solid var(--error);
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
    font-size: 1.1rem;
}

.checkIcon {
    width: 18px;
    height: 18px;
    color: var(--primary);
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

Recargar y bajar hasta "Es para / No es para". Confirmar: los bullets `✓`/`×` generados por CSS `content` desaparecen, reemplazados por los glifos `IconCheck` (verde) e `IconCross` (terracota).

- [ ] **Step 5: Commit**

```bash
git add src/components/ForWho.tsx src/components/ForWho.module.css
git commit -m "feat: redesign for-who section with line-icon bullets"
```

---

### Task 10: Pricing

**Files:**
- Modify: `src/components/Pricing.tsx` (reemplazo completo)
- Modify: `src/components/Pricing.module.css` (reemplazo completo)

- [ ] **Step 1: Reemplazar `src/components/Pricing.tsx`**

```tsx
import styles from './Pricing.module.css';

export default function Pricing() {
    return (
        <section className="section">
            <div className="container">
                <h2 className="text-center">Precio</h2>
                <div className={styles.cols}>
                    <div className={styles.col}>
                        <h3>Implementación</h3>
                        <p className={styles.amount}>USD 3.000 – 5.000</p>
                        <p className="text-muted">Pago único</p>
                    </div>
                    <div className={styles.divider} />
                    <div className={styles.col}>
                        <h3>Mantenimiento</h3>
                        <p className={styles.amount}>USD 300 – 500 <span className={styles.per}>/ mes</span></p>
                    </div>
                </div>
                <p className={`pull-quote ${styles.guarantee}`}>
                    Si no genera ahorro o mejora operativa, no avanzamos.
                </p>
            </div>
        </section>
    );
}
```

- [ ] **Step 2: Reemplazar `src/components/Pricing.module.css`**

```css
.cols {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    gap: 3rem;
    max-width: 760px;
    margin: 0 auto 3rem;
    align-items: center;
}

.col {
    text-align: center;
}

.divider {
    width: 1px;
    align-self: stretch;
    background: var(--border);
}

.amount {
    font-family: var(--font-serif);
    font-size: 1.75rem;
    margin: 1rem 0;
}

.per {
    font-size: 1rem;
    font-family: var(--font-sans);
    color: var(--muted);
}

.guarantee {
    max-width: 560px;
    margin: 0 auto;
}

@media (max-width: 640px) {
    .cols {
        grid-template-columns: 1fr;
    }

    .divider {
        width: 100%;
        height: 1px;
    }
}
```

- [ ] **Step 3: Type-check**

```bash
npx tsc --noEmit
```

Expected: sin errores.

- [ ] **Step 4: Verificación visual**

Recargar y bajar hasta "Precio". Confirmar: sin cards con sombra/gradiente, dos columnas separadas por un divisor fino, montos en serif; el guarantee final tiene el mismo tratamiento de cita itálica que Problem.

- [ ] **Step 5: Commit**

```bash
git add src/components/Pricing.tsx src/components/Pricing.module.css
git commit -m "feat: redesign pricing section as two-column layout with pull-quote"
```

---

### Task 11: Footer

**Files:**
- Modify: `src/components/Footer.tsx` (reemplazo completo)
- Modify: `src/components/Footer.module.css` (reemplazo completo)

- [ ] **Step 1: Reemplazar `src/components/Footer.tsx`**

```tsx
import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer id="califica" className={styles.footer}>
            <div className="container text-center">
                <Link href="https://forms.gle/t9RpSoLcChZciZpUA" target="_blank" className="link-action">
                    Ver si mi negocio califica →
                </Link>
                <p className={styles.copy}>© 2025 1step.</p>
            </div>
        </footer>
    );
}
```

- [ ] **Step 2: Reemplazar `src/components/Footer.module.css`**

```css
.footer {
    padding: 6rem 0 3rem;
    border-top: 1px solid var(--border);
}

.copy {
    margin-top: 3rem;
    color: var(--muted);
    font-size: 0.8rem;
    letter-spacing: 0.05em;
    text-transform: uppercase;
}
```

- [ ] **Step 3: Type-check**

```bash
npx tsc --noEmit
```

Expected: sin errores.

- [ ] **Step 4: Verificación visual**

Recargar y bajar hasta el final. Confirmar: sin botón grande con animación pulse ni fondo con glow radial, el CTA es un link subrayado y el copyright queda chico en versalitas.

- [ ] **Step 5: Commit**

```bash
git add src/components/Footer.tsx src/components/Footer.module.css
git commit -m "feat: redesign footer with understated link CTA"
```

---

### Task 12: Limpieza de assets muertos y QA final

**Files:**
- Delete: `public/images/automation.png` (reemplazado por `SolutionIllustration` en el Task 7, ya no se referencia desde ningún componente)

- [ ] **Step 1: Confirmar que no queda ninguna referencia al archivo**

```bash
grep -r "automation.png" src
```

Expected: sin resultados (exit code 1 / sin output).

- [ ] **Step 2: Borrar el asset huérfano**

```bash
git rm public/images/automation.png
```

- [ ] **Step 3: Build completo del proyecto**

```bash
npm run build
```

Expected: build exitoso, sin errores de TypeScript ni de Next.js (warnings de ESLint preexistentes como `@next/next/no-img-element` en Navbar no son bloqueantes y ya existían antes de este plan).

- [ ] **Step 4: QA visual completa en desktop y mobile**

Con `npm run dev` corriendo, abrir `http://localhost:3000` y revisar las 8 secciones (Navbar, Hero, Problem, Solution, Included, ForWho, Pricing, Footer) en:
- Desktop (~1280px de ancho)
- Mobile (~375px de ancho, usando las devtools del navegador)

Confirmar en ambos anchos: no queda ningún emoji, ningún gradiente de texto, ningún `box-shadow` con glow de color, ninguna animación `float`/`pulse`, y que el layout no se rompe (texto desbordado, columnas que no colapsan, etc.) en mobile.

- [ ] **Step 5: Commit final**

```bash
git add -A
git commit -m "chore: remove orphaned product screenshot after illustration swap"
```

---

## Spec Coverage Checklist (autorrevisión)

- Paleta (background/foreground/primary/muted/border/success/error) → Task 1 ✅
- Tipografía Newsreader + Public Sans, sin Inter → Task 1 ✅
- Eliminar glow/gradientes/animación float/pulse → Tasks 1, 5, 7, 11 ✅
- Botones sólidos → link de acción con flecha → Tasks 1, 4, 5, 11 ✅
- Iconografía de línea reemplazando emojis (Problem, Included, Solution, ForWho) → Tasks 2, 6, 7, 8, 9 ✅
- Ilustración SVG abstracta reemplazando screenshots (Hero, Solution) → Tasks 3, 5, 7, 12 ✅
- Navbar transparente con borde al hacer scroll → Task 4 ✅
- Cards con sombra → filas/listas con bordes finos (Problem, Included, Pricing) → Tasks 6, 8, 10 ✅
- Cita itálica con borde (pain point, guarantee) → Tasks 6, 10 ✅
- Logo blanco invisible sobre fondo claro → corregido con `filter: invert(1)` → Task 4 ✅

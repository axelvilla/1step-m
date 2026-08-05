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

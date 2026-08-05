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

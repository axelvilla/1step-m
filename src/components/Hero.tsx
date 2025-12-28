import Link from 'next/link';
import styles from './Hero.module.css';

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className="container text-center">
                <div className={styles.pill}>
                    Resultados operativos en 30 días
                </div>
                <h1 className={styles.title}>
                    Eliminamos procesos manuales en <span className={styles.highlight}>negocios de servicios</span>
                </h1>
                <p className={styles.subtitle}>
                    Construimos software operativo a medida que ahorra tiempo y dinero.<br />
                    <span className={styles.muted}>Sin agencias. Sin humo. Sin contratos largos.</span>
                </p>
                <div className={styles.actions}>
                    <Link href="https://forms.gle/t9RpSoLcChZciZpUA" target="_blank" className="btn btn-primary">
                        Ver si mi negocio califica
                    </Link>
                </div>


            </div>
            <div className={styles.glow}></div>
        </section>
    );
}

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

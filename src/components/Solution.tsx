import styles from './Solution.module.css';

export default function Solution() {
    return (
        <section className={`section ${styles.solution}`}>
            <div className="container">
                <h2 className="text-center">Qué hace 1step</h2>
                <p className="text-center text-muted" style={{ fontSize: '1.25rem', marginBottom: '3rem' }}>
                    Construimos un sistema interno a medida que:
                </p>

                <div className={styles.contentGrid}>
                    <div className={styles.imageContainer}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src="/images/automation.png"
                            alt="Automatización de procesos"
                            className={styles.solutionImage}
                        />
                    </div>
                    <div className={styles.features}>
                        <div className={styles.featureItem}>
                            <span className={styles.check}>✅</span>
                            <h3>Centraliza toda tu operación</h3>
                        </div>
                        <div className={styles.featureItem}>
                            <span className={styles.check}>✅</span>
                            <h3>Automatiza tareas repetitivas</h3>
                        </div>
                        <div className={styles.featureItem}>
                            <span className={styles.check}>✅</span>
                            <h3>Reduce errores humanos</h3>
                        </div>
                        <div className={styles.featureItem}>
                            <span className={styles.check}>✅</span>
                            <h3>Te devuelve control y datos reales</h3>
                        </div>
                    </div>
                    <div className={styles.highlight}>
                        <p>Todo en 30 días.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

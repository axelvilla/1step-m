import styles from './Included.module.css';

export default function Included() {
    return (
        <section className="section">
            <div className="container">
                <h2 className="text-center">QUÉ INCLUYE</h2>
                <div className={styles.bentoGrid}>
                    <div className={styles.bentoItem}>
                        <span className={styles.icon}>⚙️</span>
                        <h3>Backend propio</h3>
                        <p className="text-muted">No usamos plantillas.</p>
                    </div>
                    <div className={styles.bentoItem}>
                        <span className={styles.icon}>🎨</span>
                        <h3>Frontend simple</h3>
                        <p className="text-muted">Diseño usable y limpio.</p>
                    </div>
                    <div className={styles.bentoItem}>
                        <span className={styles.icon}>⚡</span>
                        <h3>Automatizaciones</h3>
                        <p className="text-muted">Reales y efectivas.</p>
                    </div>
                    <div className={styles.bentoItem}>
                        <span className={styles.icon}>🔗</span>
                        <h3>Integraciones</h3>
                        <p className="text-muted">Conectamos lo necesario.</p>
                    </div>
                    <div className={styles.bentoItem}>
                        <span className={styles.icon}>🛡️</span>
                        <h3>Soporte y mantenimiento</h3>
                        <p className="text-muted">Garantía de funcionamiento.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

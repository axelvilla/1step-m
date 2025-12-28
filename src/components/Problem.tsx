import styles from './Problem.module.css';

export default function Problem() {
    return (
        <section className="section">
            <div className="container">
                <h2 className="text-center">¿Te pasa esto?</h2>
                <div className="grid grid-2">
                    <div className={styles.card}>
                        <div className={styles.icon}>❌</div>
                        <h3>Usás Excel, WhatsApp y papel para todo</h3>
                    </div>
                    <div className={styles.card}>
                        <div className={styles.icon}>⏳</div>
                        <h3>Perdés horas en tareas repetitivas</h3>
                    </div>
                    <div className={styles.card}>
                        <div className={styles.icon}>📉</div>
                        <h3>No tenés datos claros para decidir</h3>
                    </div>
                    <div className={styles.card}>
                        <div className={styles.icon}>😵‍💫</div>
                        <h3>Cada empleado trabaja a su manera</h3>
                    </div>
                </div>
                <div className={styles.painPoint}>
                    <p>👉 Esto no escala y te cuesta plata todos los meses.</p>
                </div>
            </div>
        </section>
    );
}

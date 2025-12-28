import styles from './Pricing.module.css';

export default function Pricing() {
    return (
        <section className="section">
            <div className="container">
                <h2 className="text-center">PRECIO</h2>
                <div className={styles.cards}>
                    <div className={`${styles.card} ${styles.main}`}>
                        <h3>Implementación</h3>
                        <p className={styles.amount}>USD 3.000 – 5.000</p>
                        <p className="text-muted">Pago único</p>
                    </div>
                    <div className={styles.card}>
                        <h3>Mantenimiento</h3>
                        <p className={styles.amount}>USD 300 – 500 <span style={{ fontSize: '1rem', fontWeight: 400 }}>/ mes</span></p>
                    </div>
                </div>
                <p className={styles.guarantee}>👉 Si no genera ahorro o mejora operativa, no avanzamos.</p>
            </div>
        </section>
    );
}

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

import styles from './Pricing.module.css';
import Reveal from '@/components/Reveal';

export default function Pricing() {
    return (
        <section className="section">
            <div className="container">
                <Reveal>
                    <h2 className="text-center">Precio del software a medida</h2>
                </Reveal>
                <div className={styles.cols}>
                    <Reveal>
                        <div className={`card ${styles.col}`}>
                            <h3>Implementación</h3>
                            <p className={styles.amount}>Desde USD 3.000</p>
                            <p className="text-muted-light">Pago único · el alcance define el total, sin techo fijo</p>
                        </div>
                    </Reveal>
                    <Reveal delayMs={80}>
                        <div className={`card ${styles.col}`}>
                            <h3>Mantenimiento</h3>
                            <p className={styles.amount}>USD 300 – 500<span className={styles.per}> / mes</span></p>
                        </div>
                    </Reveal>
                </div>
                <Reveal>
                    <p className={`pull-quote text-center ${styles.guarantee}`}>Si no genera ahorro o mejora operativa, no avanzamos.</p>
                </Reveal>
            </div>
        </section>
    );
}

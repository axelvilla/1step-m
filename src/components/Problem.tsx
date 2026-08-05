import styles from './Problem.module.css';
import { IconCross, IconHourglass, IconTrendDown, IconScatter } from '@/components/icons';

export default function Problem() {
    return (
        <section className="section">
            <div className="container">
                <h2 className="text-center">¿Te pasa esto?</h2>
                <div className={styles.list}>
                    <div className={styles.row}>
                        <IconCross className={styles.icon} />
                        <h3>Usás Excel, WhatsApp y papel para todo</h3>
                    </div>
                    <div className={styles.row}>
                        <IconHourglass className={styles.icon} />
                        <h3>Perdés horas en tareas repetitivas</h3>
                    </div>
                    <div className={styles.row}>
                        <IconTrendDown className={styles.icon} />
                        <h3>No tenés datos claros para decidir</h3>
                    </div>
                    <div className={styles.row}>
                        <IconScatter className={styles.icon} />
                        <h3>Cada empleado trabaja a su manera</h3>
                    </div>
                </div>
                <p className={`pull-quote ${styles.painPoint}`}>
                    Esto no escala y te cuesta plata todos los meses.
                </p>
            </div>
        </section>
    );
}

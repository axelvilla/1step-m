import styles from './ForWho.module.css';
import { IconCheck, IconCross } from '@/components/icons';

export default function ForWho() {
    return (
        <section className="section">
            <div className={`container ${styles.split}`}>
                <div className={`${styles.col} ${styles.isFor}`}>
                    <h2>Es para:</h2>
                    <ul>
                        <li>
                            <IconCheck className={styles.checkIcon} />
                            Negocios de servicios que ya facturan
                        </li>
                    </ul>
                </div>
                <div className={`${styles.col} ${styles.notFor}`}>
                    <h2>No es para:</h2>
                    <ul>
                        <li>
                            <IconCross className={styles.crossIcon} />
                            Emprendedores sin ingresos
                        </li>
                        <li>
                            <IconCross className={styles.crossIcon} />
                            Ideas sin operación real
                        </li>
                        <li>
                            <IconCross className={styles.crossIcon} />
                            Quien busca lo más barato
                        </li>
                    </ul>
                </div>
            </div>
        </section>
    );
}

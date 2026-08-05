import styles from './ForWho.module.css';
import { IconCheck, IconCross } from '@/components/icons';
import Reveal from '@/components/Reveal';

export default function ForWho() {
    return (
        <section className="section">
            <div className="container">
                <Reveal>
                    <h2 className="text-center">¿Para quién es esto?</h2>
                </Reveal>
                <div className={styles.split}>
                    <Reveal>
                        <div className={`card ${styles.col}`}>
                            <h3>Es para:</h3>
                            <ul>
                                <li>
                                    <IconCheck className={styles.checkIcon} />
                                    Negocios de servicios que ya facturan
                                </li>
                            </ul>
                        </div>
                    </Reveal>
                    <Reveal delayMs={80}>
                        <div className={`card ${styles.col}`}>
                            <h3>No es para:</h3>
                            <ul>
                                <li><IconCross className={styles.crossIcon} />Emprendedores sin ingresos</li>
                                <li><IconCross className={styles.crossIcon} />Ideas sin operación real</li>
                                <li><IconCross className={styles.crossIcon} />Quien busca lo más barato</li>
                            </ul>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}

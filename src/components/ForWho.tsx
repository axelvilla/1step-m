import styles from './ForWho.module.css';

export default function ForWho() {
    return (
        <section className="section">
            <div className={`container ${styles.split}`}>
                <div className={`${styles.col} ${styles.isFor}`}>
                    <h2>Es para:</h2>
                    <ul>
                        <li>Negocios de servicios que ya facturan</li>
                    </ul>
                </div>
                <div className={`${styles.col} ${styles.notFor}`}>
                    <h2>No es para:</h2>
                    <ul>
                        <li>Emprendedores sin ingresos</li>
                        <li>Ideas sin operación real</li>
                        <li>Quien busca lo más barato</li>
                    </ul>
                </div>
            </div>
        </section>
    );
}

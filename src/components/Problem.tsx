import styles from './Problem.module.css';
import { IconCross, IconHourglass, IconTrendDown, IconScatter } from '@/components/icons';
import Reveal from '@/components/Reveal';

const points = [
    { icon: IconCross, text: 'Excel, WhatsApp y papel para gestionar todo' },
    { icon: IconHourglass, text: 'Horas perdidas en tareas repetitivas' },
    { icon: IconTrendDown, text: 'Decisiones a ciegas, sin datos reales' },
    { icon: IconScatter, text: 'Cada persona del equipo trabaja distinto' },
];

export default function Problem() {
    return (
        <section className="section">
            <div className="container">
                <Reveal>
                    <h2 className="text-center">¿Te suena familiar?</h2>
                </Reveal>
                <div className={`grid grid-4 ${styles.grid}`}>
                    {points.map((point, index) => {
                        const Icon = point.icon;
                        return (
                            <Reveal key={point.text} delayMs={index * 80}>
                                <div className={`card ${styles.card}`}>
                                    <Icon className={styles.icon} />
                                    <p className={styles.text}>{point.text}</p>
                                </div>
                            </Reveal>
                        );
                    })}
                </div>
                <Reveal>
                    <p className={`pull-quote text-center ${styles.closing}`}>Todo eso tiene un costo — todos los meses.</p>
                </Reveal>
            </div>
        </section>
    );
}

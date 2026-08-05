import Link from 'next/link';
import styles from './Included.module.css';
import { IconGear, IconLayout, IconBolt } from '@/components/icons';
import Reveal from '@/components/Reveal';

const services = [
    { icon: IconGear, title: 'Software a medida', desc: 'Sistemas internos diseñados para tu operación. Sin plantillas, sin límites de alcance.' },
    { icon: IconLayout, title: 'Páginas web', desc: 'Sitios rápidos y bien construidos que representan tu marca como corresponde.' },
    { icon: IconBolt, title: 'Automatizaciones', desc: 'Conectamos tus herramientas para que el trabajo se haga solo.' },
];

export default function Included() {
    return (
        <section className="section">
            <div className="container">
                <Reveal>
                    <span className="eyebrow eyebrow-light text-center">Así lo resolvemos</span>
                    <h2 className="text-center">Qué hacemos</h2>
                </Reveal>
                <div className={`grid grid-4 ${styles.grid}`}>
                    {services.map((service, index) => {
                        const Icon = service.icon;
                        return (
                            <Reveal key={service.title} delayMs={index * 80}>
                                <div className={`card ${styles.card}`}>
                                    <Icon className={styles.icon} />
                                    <h3>{service.title}</h3>
                                    <p className="text-muted-light">{service.desc}</p>
                                </div>
                            </Reveal>
                        );
                    })}
                    <Reveal delayMs={services.length * 80}>
                        <Link href="#mailo" className={`card ${styles.card} ${styles.mailoCard}`}>
                            <span className={styles.mailoBadge}>Nuevo</span>
                            <h3>M.A.I.L.O</h3>
                            <p className={styles.mailoDesc}>Tu propio asistente de IA, entrenado con la información de tu empresa.</p>
                            <span className={styles.mailoLink}>Conocer M.A.I.L.O →</span>
                        </Link>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}

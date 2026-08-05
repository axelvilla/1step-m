import styles from './Included.module.css';
import { IconGear, IconLayout, IconBolt, IconLink, IconShield } from '@/components/icons';

const items = [
    { icon: IconGear, title: 'Backend propio', desc: 'No usamos plantillas.' },
    { icon: IconLayout, title: 'Frontend simple', desc: 'Diseño usable y limpio.' },
    { icon: IconBolt, title: 'Automatizaciones', desc: 'Reales y efectivas.' },
    { icon: IconLink, title: 'Integraciones', desc: 'Conectamos lo necesario.' },
    { icon: IconShield, title: 'Soporte y mantenimiento', desc: 'Garantía de funcionamiento.' },
];

export default function Included() {
    return (
        <section className="section">
            <div className="container">
                <h2 className="text-center">Qué incluye</h2>
                <div className={styles.list}>
                    {items.map((item, index) => {
                        const Icon = item.icon;
                        return (
                            <div className={styles.row} key={item.title}>
                                <span className={styles.number}>{String(index + 1).padStart(2, '0')}</span>
                                <Icon className={styles.icon} />
                                <div>
                                    <h3>{item.title}</h3>
                                    <p className="text-muted">{item.desc}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

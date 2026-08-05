import Link from 'next/link';
import styles from './Mailo.module.css';
import { IconSparkle, IconBolt, IconMic } from '@/components/icons';
import Reveal from '@/components/Reveal';

const features = [
    { icon: IconSparkle, text: 'Entrenado con tu información' },
    { icon: IconBolt, text: 'Centraliza automatizaciones' },
    { icon: IconMic, text: 'Te ayuda a decidir' },
];

export default function Mailo() {
    return (
        <section id="mailo" className={`section section-dark ${styles.mailo}`}>
            <div className={`container ${styles.inner}`}>
                <Reveal className={styles.copy}>
                    <span className="eyebrow eyebrow-dark">Presentamos M.A.I.L.O</span>
                    <h2>El asistente que conoce tu empresa.</h2>
                    <p className={styles.body}>
                        M.A.I.L.O es un asistente de voz entrenado con la información real de tu negocio — sin alucinaciones, sin respuestas genéricas. Centraliza tus automatizaciones y te ayuda a tomar decisiones con datos, no con intuición.
                    </p>
                    <div className={styles.features}>
                        {features.map((feature) => {
                            const Icon = feature.icon;
                            return (
                                <div className={styles.feature} key={feature.text}>
                                    <Icon className={styles.featureIcon} />
                                    <span>{feature.text}</span>
                                </div>
                            );
                        })}
                    </div>
                    <div className={styles.pricing}>
                        <div>
                            <div className={styles.priceAmount}>USD 600</div>
                            <div className={styles.priceLabel}>hardware, pago único</div>
                        </div>
                        <div className={styles.priceSeparator} aria-hidden="true">+</div>
                        <div>
                            <div className={styles.priceAmount}>USD 30<span className={styles.per}>/mes</span></div>
                            <div className={styles.priceLabel}>suscripción</div>
                        </div>
                    </div>
                    <Link href="https://forms.gle/t9RpSoLcChZciZpUA" target="_blank" className="pill-btn pill-btn-dark">
                        Quiero saber más →
                    </Link>
                </Reveal>
                <Reveal delayMs={150} className={styles.imageWrap}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/images/mailo-device.png" alt="Dispositivo M.A.I.L.O montado en el techo, con aro de luz RGB" className={styles.image} />
                </Reveal>
            </div>
        </section>
    );
}

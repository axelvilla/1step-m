import Link from 'next/link';
import styles from './Footer.module.css';
import Reveal from '@/components/Reveal';

export default function Footer() {
    return (
        <footer id="califica" className={styles.footer}>
            <div className="container text-center">
                <Reveal>
                    <Link href="https://forms.gle/t9RpSoLcChZciZpUA" target="_blank" className="pill-btn pill-btn-light">
                        Ver si mi negocio califica →
                    </Link>
                    <p className={styles.copy}>© 2025 1step.</p>
                </Reveal>
            </div>
        </footer>
    );
}

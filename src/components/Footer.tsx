import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer id="califica" className={styles.footer}>
            <div className="container text-center">
                <Link href="https://forms.gle/t9RpSoLcChZciZpUA" target="_blank" className={styles.ctaButton}>
                    Ver si mi negocio califica
                </Link>
                <p className={styles.copy}>&copy; 2025 1step.</p>
            </div>
        </footer>
    );
}

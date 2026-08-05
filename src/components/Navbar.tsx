import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
    return (
        <nav className={styles.navbar}>
            <div className={`container ${styles.container}`}>
                <div className={styles.brand}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/images/1step-nobg.png" alt="" className={styles.icon} />
                    <div className={styles.logo}>1step</div>
                </div>
                <Link href="https://forms.gle/t9RpSoLcChZciZpUA" target="_blank" className={`pill-btn pill-btn-dark ${styles.cta}`}>
                    ¿Califico?
                </Link>
            </div>
        </nav>
    );
}

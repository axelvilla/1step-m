import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
    return (
        <nav className={styles.navbar}>
            <div className={`container ${styles.container}`}>
                <div className={styles.brand}>
                    <img src="/images/1step-nobg.png" alt="" className={styles.icon} />
                    <div className={styles.logo}>1step</div>
                </div>
                <Link href="https://forms.gle/t9RpSoLcChZciZpUA" target="_blank" className={`btn btn-secondary ${styles.cta}`}>
                    ¿Califico?
                </Link>
            </div>
        </nav>
    );
}

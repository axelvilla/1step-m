'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
            <div className={`container ${styles.container}`}>
                <div className={styles.brand}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/images/1step-nobg.png" alt="" className={styles.icon} />
                    <div className={styles.logo}>1step</div>
                </div>
                <Link href="https://forms.gle/t9RpSoLcChZciZpUA" target="_blank" className={`link-action ${styles.cta}`}>
                    ¿Califico? →
                </Link>
            </div>
        </nav>
    );
}

'use client'

import { useState } from 'react'
import Link from 'next/link'
import styles from './Header.module.css'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className={styles.header}>
      <nav className={styles.navbar}>
        <div className="container">
          <div className={styles.navContent}>
            <div className={styles.logo}>
              <Link href="/">
                <h2>Zoyan Tech Academy</h2>
              </Link>
            </div>
            
            <div className={`${styles.navMenu} ${isMenuOpen ? styles.active : ''}`}>
              <Link href="#home" className={styles.navLink}>Home</Link>
              <Link href="#about" className={styles.navLink}>About</Link>
              <Link href="#services" className={styles.navLink}>Services</Link>
              <Link href="#courses" className={styles.navLink}>Courses</Link>
              <Link href="#contact" className={styles.navLink}>Contact</Link>
            </div>
            
            <button 
              className={styles.mobileMenuBtn}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              ☰
            </button>
          </div>
        </div>
      </nav>
    </header>
  )
}

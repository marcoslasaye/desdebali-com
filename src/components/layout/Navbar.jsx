import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import Button from '../ui/Button';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMenu = () => setMobileMenuOpen(prev => !prev);
  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.navContainer}`}>
        <Link to="/" className={styles.logoLink} onClick={closeMenu}>
          <img src="/assets/logo.webp" alt="Desde Bali Logo" className={styles.logoImg} />
          <span className={styles.brandTitle}>Desde Bali</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className={styles.desktopNav}>
          <NavLink 
            to="/" 
            className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
            end
          >
            Inicio
          </NavLink>
          <NavLink 
            to="/servicios" 
            className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
          >
            Servicios
          </NavLink>
          <NavLink 
            to="/sobre-mi" 
            className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
          >
            Sobre mí
          </NavLink>
          <NavLink 
            to="/contacto" 
            className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
          >
            Contacto
          </NavLink>
        </nav>

        {/* Desktop CTA */}
        <div className={styles.desktopCta}>
          <Button to="/servicios" variant="primary" size="md" icon={<ArrowRight size={16} />}>
            Consultoría
          </Button>
        </div>

        {/* Mobile Hamburger Button */}
        <button 
          className={styles.hamburgerBtn} 
          onClick={toggleMenu} 
          aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
        >
          {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className={styles.mobileMenu}>
          <nav className={styles.mobileNavLinks}>
            <NavLink 
              to="/" 
              className={({ isActive }) => `${styles.mobileNavLink} ${isActive ? styles.mobileActive : ''}`}
              onClick={closeMenu}
              end
            >
              Inicio
            </NavLink>
            <NavLink 
              to="/servicios" 
              className={({ isActive }) => `${styles.mobileNavLink} ${isActive ? styles.mobileActive : ''}`}
              onClick={closeMenu}
            >
              Servicios
            </NavLink>
            <NavLink 
              to="/sobre-mi" 
              className={({ isActive }) => `${styles.mobileNavLink} ${isActive ? styles.mobileActive : ''}`}
              onClick={closeMenu}
            >
              Sobre mí
            </NavLink>
            <NavLink 
              to="/contacto" 
              className={({ isActive }) => `${styles.mobileNavLink} ${isActive ? styles.mobileActive : ''}`}
              onClick={closeMenu}
            >
              Contacto
            </NavLink>
            <div className={styles.mobileCtaWrapper}>
              <Button to="/servicios" variant="primary" size="lg" fullWidth onClick={closeMenu}>
                Reservar Consultoría
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

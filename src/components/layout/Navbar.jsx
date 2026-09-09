import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, ArrowRight, ChevronDown, FileText, Home, Building2 } from 'lucide-react';
import Button from '../ui/Button';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const toggleMenu = () => setMobileMenuOpen(prev => !prev);
  const closeMenu = () => {
    setMobileMenuOpen(false);
    setDropdownOpen(false);
  };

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

          {/* Areas / Topic Clusters Dropdown */}
          <div 
            className={styles.dropdownWrapper}
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <a href="/#areas" className={styles.dropdownTrigger}>
              <span>Áreas</span>
              <ChevronDown size={14} className={`${styles.chevron} ${dropdownOpen ? styles.chevronRotated : ''}`} />
            </a>

            {dropdownOpen && (
              <div className={styles.dropdownMenu}>
                <a href="/#visados-legalidad" className={styles.dropdownItem} onClick={() => setDropdownOpen(false)}>
                  <div className={styles.itemIcon}>
                    <FileText size={16} />
                  </div>
                  <div className={styles.itemText}>
                    <strong className={styles.itemTitle}>Visados y Permisos</strong>
                    <span className={styles.itemSubtitle}>KITAS, B211A y residencia legal</span>
                  </div>
                </a>

                <a href="/#vida-alquileres" className={styles.dropdownItem} onClick={() => setDropdownOpen(false)}>
                  <div className={styles.itemIcon}>
                    <Home size={16} />
                  </div>
                  <div className={styles.itemText}>
                    <strong className={styles.itemTitle}>Vivir en Bali y Villas</strong>
                    <span className={styles.itemSubtitle}>Zonas, contratos y coste real</span>
                  </div>
                </a>

                <a href="/#inversion-pma" className={styles.dropdownItem} onClick={() => setDropdownOpen(false)}>
                  <div className={styles.itemIcon}>
                    <Building2 size={16} />
                  </div>
                  <div className={styles.itemText}>
                    <strong className={styles.itemTitle}>Inversión y Negocios (PT PMA)</strong>
                    <span className={styles.itemSubtitle}>Empresas, terrenos y hostelería</span>
                  </div>
                </a>
              </div>
            )}
          </div>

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

            {/* Mobile Clusters Group */}
            <div className={styles.mobileClusterGroup}>
              <span className={styles.mobileGroupTitle}>Áreas de Asesoramiento</span>
              <a href="/#visados-legalidad" className={styles.mobileSubLink} onClick={closeMenu}>
                <FileText size={16} className={styles.mobileSubIcon} />
                <span>Visados y Permisos</span>
              </a>
              <a href="/#vida-alquileres" className={styles.mobileSubLink} onClick={closeMenu}>
                <Home size={16} className={styles.mobileSubIcon} />
                <span>Vivir en Bali y Villas</span>
              </a>
              <a href="/#inversion-pma" className={styles.mobileSubLink} onClick={closeMenu}>
                <Building2 size={16} className={styles.mobileSubIcon} />
                <span>Inversión y Negocios PT PMA</span>
              </a>
            </div>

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

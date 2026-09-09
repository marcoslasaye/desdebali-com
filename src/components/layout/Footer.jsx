import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ShieldCheck, Mail, MessageCircle } from 'lucide-react';
import styles from './Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerGrid}`}>
        {/* Brand Column */}
        <div className={styles.brandCol}>
          <div className={styles.brandHeader}>
            <img src="/assets/logo.webp" alt="Desde Bali" className={styles.logo} />
            <span className={styles.brandName}>Desde Bali</span>
          </div>
          <p className={styles.brandBio}>
            Asesoría pragmática y 100% legal para vivir, invertir y emprender en Indonesia de la mano de un gestor hotelero en activo.
          </p>
          <div className={styles.badgeLocation}>
            <MapPin size={16} className={styles.locationIcon} />
            <span>Bali, Indonesia (Operativa Local)</span>
          </div>
        </div>

        {/* Links Column */}
        <div className={styles.linksCol}>
          <h4 className={styles.colTitle}>Navegación</h4>
          <ul className={styles.linkList}>
            <li><Link to="/">Inicio</Link></li>
            <li><Link to="/servicios">Planes & Tarifas</Link></li>
            <li><Link to="/sobre-mi">Sobre mí & Experiencia</Link></li>
            <li><Link to="/contacto">Contacto & Formulario</Link></li>
          </ul>
        </div>

        {/* Services Summary Column */}
        <div className={styles.linksCol}>
          <h4 className={styles.colTitle}>Consultorías</h4>
          <ul className={styles.linkList}>
            <li><Link to="/servicios">Sesión Exploración 1:1</Link></li>
            <li><Link to="/servicios">Plan Relocación Total</Link></li>
            <li><Link to="/servicios">Inversión & Creación PT PMA</Link></li>
            <li><Link to="/servicios">Auditoría Hotelera</Link></li>
          </ul>
        </div>

        {/* Direct Contact & Trust */}
        <div className={styles.contactCol}>
          <h4 className={styles.colTitle}>Contacto Directo</h4>
          <div className={styles.contactItem}>
            <MessageCircle size={18} className={styles.contactIcon} />
            <a href="https://wa.me/6282235392829?text=Hola%20quiero%20informaci%C3%B3n%20sobre%20asesor%C3%ADa%20en%20Bali" target="_blank" rel="noopener noreferrer">
              WhatsApp Directo
            </a>
          </div>
          <div className={styles.contactItem}>
            <Mail size={18} className={styles.contactIcon} />
            <a href="mailto:info@desdebali.com">info@desdebali.com</a>
          </div>
          <div className={styles.trustBox}>
            <ShieldCheck size={18} className={styles.shieldIcon} />
            <span>Información contrastada y validada en terreno legal indonesio.</span>
          </div>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <div className={`container ${styles.bottomContainer}`}>
          <p>© {currentYear} DesdeBali.com — Todos los derechos reservados.</p>
          <div className={styles.legalLinks}>
            <span>Aviso Legal</span>
            <span>·</span>
            <span>Política de Privacidad</span>
            <span>·</span>
            <span>Términos del Servicio</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

import React from 'react';
import { CheckCircle2, ArrowRight, ShieldCheck, Star } from 'lucide-react';
import Button from '../ui/Button';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.heroSection}>
      <div className={`container ${styles.heroContainer}`}>
        {/* Left Column: Copy & CTA Cluster */}
        <div className={styles.heroContent}>
          <h1 className={styles.title}>
            Tu paso a paso para vivir y emprender en Indonesia <span className={styles.highlightText}>sin sorpresas.</span>
          </h1>

          <p className={styles.subtitle}>
            Asesoramiento directo y 100% legal de alguien que vive en Bali y gestiona un hotel en activo. Evita errores costosos en visados, zonas donde vivir y costes reales.
          </p>

          <div className={styles.ctaCluster}>
            <Button to="/servicios" variant="primary" size="lg" icon={<ArrowRight size={18} />}>
              Reservar Consultoría
            </Button>
            <Button to="/servicios" variant="outline" size="lg">
              Ver Planes y Tarifas ↓
            </Button>
          </div>

          {/* Micro-Trust Bar */}
          <div className={styles.trustBar}>
            <div className={styles.trustItem}>
              <CheckCircle2 size={16} className={styles.checkIcon} />
              <span>Experiencia directa sobre el terreno</span>
            </div>
            <div className={styles.trustItem}>
              <CheckCircle2 size={16} className={styles.checkIcon} />
              <span>Cero teorías, 100% operativo</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

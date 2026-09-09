import React from 'react';
import { ShieldCheck, CheckCircle2, ArrowRight, Scale, Eye, Wrench } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import SEO from '../components/seo/SEO';
import styles from './SobreMi.module.css';

const sobreMiSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  'mainEntity': {
    '@type': 'Person',
    'name': 'Marcos López Sapitri',
    'jobTitle': 'Gestor Hotelero & Consultor de Inversión y Relocación',
    'worksFor': {
      '@type': 'Organization',
      'name': 'Desde Bali'
    },
    'description': 'Especialista en operativa local, gestión hotelera, visados e inversión en Indonesia.',
    'image': 'https://desdebali.com/assets/hotelmanager.webp',
    'url': 'https://desdebali.com/sobre-mi'
  }
};

export default function SobreMi() {
  const pillars = [
    {
      icon: <Scale size={24} className={styles.pillarIcon} />,
      title: 'Rigor Legal',
      desc: 'Cumplimiento estricto de la normativa de inmigración e inversión indonesia. Nada de zonas grises ni atajos que pongan en riesgo tu estancia o patrimonio.'
    },
    {
      icon: <Eye size={24} className={styles.pillarIcon} />,
      title: 'Transparencia Radical',
      desc: 'Costes reales, tiempos burocráticos sin maquillar y advertencias claras sobre las dificultades y retos que no aparecen en Instagram.'
    },
    {
      icon: <Wrench size={24} className={styles.pillarIcon} />,
      title: 'Soluciones Operativas',
      desc: 'Respuestas nacidas del día a día en la gestión de un hotel en activo: contratos con personal local, licencias de actividad y trato con la administración.'
    }
  ];

  return (
    <div className={styles.pageWrapper}>
      <SEO
        title="Sobre Mí — Marcos López | Gestor Hotelero y Consultor en Bali"
        description="Conoce mi trayectoria como gestor hotelero en Bali y cómo puedo ayudarte a evitar errores legales y financieros en tu llegada a Indonesia."
        pathname="/sobre-mi"
        image="/assets/hotelmanager.webp"
        schema={sobreMiSchema}
      />
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>
              De gestor hotelero a tu guía de <span className={styles.highlight}>confianza en Bali.</span>
            </h1>
            <p className={styles.heroSubtitle}>
              Conozco la realidad operativa de Indonesia desde adentro. Te ofrezco asesoría pragmática y transparente para que tu traslado o inversión en la isla sea seguro, rentable y sin sorpresas.
            </p>
            <div className={styles.heroCta}>
              <Button to="/servicios" variant="primary" size="lg" icon={<ArrowRight size={18} />}>
                Reserva tu sesión de claridad
              </Button>
            </div>
            <div className={styles.trustRow}>
              <div className={styles.trustBadge}>
                <CheckCircle2 size={16} className={styles.checkIcon} />
                <span>Asesoría 100% verificada</span>
              </div>
              <span className={styles.dot}>•</span>
              <div className={styles.trustBadge}>
                <CheckCircle2 size={16} className={styles.checkIcon} />
                <span>Experiencia operativa diaria</span>
              </div>
            </div>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.imageCard}>
              <img 
                src="/assets/hotelmanager.webp" 
                alt="Consultor y gestor hotelero en Bali" 
                className={styles.portraitImg} 
              />
              <div className={styles.floatingExpBadge}>
                <div className={styles.expIconCircle}>
                  <ShieldCheck size={20} className={styles.expIcon} />
                </div>
                <div>
                  <div className={styles.expTitle}>Experiencia Operativa</div>
                  <div className={styles.expSubtitle}>Residente & Gestor en Bali</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className={styles.storySection}>
        <div className={`container ${styles.storyGrid}`}>
          <div className={styles.storyHeader}>
            <h2 className={styles.storyTitle}>La historia detrás de Desde Bali.</h2>
          </div>
          <div className={styles.storyBody}>
            <p className={styles.leadParagraph}>
              Mi camino no empezó en una oficina de consultoría teórica, sino directamente en el terreno. Llegué a Bali con la misión de gestionar un hotel, enfrentándome de primera mano a los desafíos reales que implica operar un negocio y vivir legalmente en Indonesia.
            </p>
            <p>
              Desde lidiar con regulaciones cambiantes y burocracia compleja, hasta entender las dinámicas culturales del equipo local, contratos de alquiler a largo plazo (Leasehold) y normativas impositivas. Esta <strong>experiencia real de campo</strong> me enseñó que la teoría no sirve de nada sin una comprensión práctica de cómo funcionan realmente las cosas aquí.
            </p>
            <p>
              Hoy utilizo ese conocimiento acumulado, los errores superados y los éxitos alcanzados para ser el puente entre personas e inversores internacionales y la realidad indonesia. No te ofrezco consejos de manual ni promesas vacías, sino soluciones pragmáticas nacidas de la experiencia directa.
            </p>
          </div>
        </div>
      </section>

      {/* Methodology & Pillars */}
      <section className={styles.pillarsSection}>
        <div className="container">
          <div className={styles.pillarsHeader}>
            <h2 className={styles.pillarsTitle}>Pilares de mi asesoría</h2>
            <p className={styles.pillarsDesc}>Cómo aseguro tu tranquilidad y ahorro de tiempo en cada decisión.</p>
          </div>

          <div className={styles.pillarsGrid}>
            {pillars.map((pillar, idx) => (
              <Card key={idx} padding="lg" hover className={styles.pillarCard}>
                <div className={styles.pillarIconWrapper}>
                  {pillar.icon}
                </div>
                <h3 className={styles.pillarCardTitle}>{pillar.title}</h3>
                <p className={styles.pillarCardDesc}>{pillar.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className={styles.bottomCtaSection}>
        <div className="container">
          <div className={styles.ctaBox}>
            <h2>¿Quieres evitar errores costosos en tu proyecto en Bali?</h2>
            <p>Hablemos en una sesión personalizada de 60 minutos y resolvamos todas tus dudas.</p>
            <Button to="/servicios" variant="secondary" size="lg" icon={<ArrowRight size={18} />}>
              Ver Planes y Agendar
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

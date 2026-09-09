import React from 'react';
import { ArrowRight, ShieldCheck, CheckCircle2, Building, MessageSquareQuote } from 'lucide-react';
import Hero from '../components/sections/Hero';
import TrustBar from '../components/sections/TrustBar';
import TopicClusters from '../components/sections/TopicClusters';
import ServicesPreview from '../components/sections/ServicesPreview';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import SEO from '../components/seo/SEO';
import styles from './Home.module.css';

const homeSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  'name': 'Desde Bali — Consultoría & Asesoría en Indonesia',
  'image': 'https://desdebali.com/assets/hero-workspace.webp',
  'description': 'Asesoramiento experto, real y operativo para vivir, invertir o trasladarte a Bali e Indonesia sin sorpresas. De la mano de un gestor hotelero en activo.',
  'url': 'https://desdebali.com',
  'telephone': '+6282235392829',
  'priceRange': '95€ - 450€',
  'address': {
    '@type': 'PostalAddress',
    'addressLocality': 'Bali',
    'addressCountry': 'ID'
  },
  'founder': {
    '@type': 'Person',
    'name': 'Marcos López Sapitri',
    'jobTitle': 'Gestor Hotelero y Asesor de Relocación en Indonesia'
  }
};

export default function Home() {
  return (
    <div className={styles.homePage}>
      <SEO
        title="Asesoría & Consultoría en Indonesia | Vivir e Invertir"
        description="Asesoramiento experto, real y operativo para vivir, invertir o trasladarte a Bali e Indonesia sin sorpresas. De la mano de un gestor hotelero en activo."
        pathname="/"
        schema={homeSchema}
      />
      <Hero />

      {/* Topic Pillars / Clusters - Immediate Above-The-Fold Hub */}
      <TopicClusters />

      <TrustBar />

      {/* Authority Section: Gestor Hotelero en Bali */}
      <section className={styles.authoritySection}>
        <div className={`container ${styles.authorityContainer}`}>
          <div className={styles.authorityVisual}>
            <img 
              src="/assets/hero-workspace.webp" 
              alt="Entorno de trabajo y hotel en Bali" 
              className={styles.authorityImg} 
            />
            <div className={styles.experienceBadge}>
              <span className={styles.expNumber}>100%</span>
              <span className={styles.expLabel}>Operativa Local Diaria</span>
            </div>
          </div>

          <div className={styles.authorityContent}>
            <h2 className={styles.authorityTitle}>
              ¿Por qué asesorarte con alguien que gestiona un hotel en Bali?
            </h2>
            <p className={styles.authorityParagraph}>
              Muchos llegan a Bali con visado de turista y al mes se convierten en "asesores de vida". La realidad del país es mucho más compleja: normativas tributarias cambiantes, requisitos de inmigración estrictos y un mercado inmobiliario con trampas legales frecuentes.
            </p>
            <p className={styles.authorityParagraph}>
              Al gestionar activamente un establecimiento hotelero en Bali, negocio contratos reales, lidio con licencias indonesias, permisos y bancos todos los días. Esa es la experiencia pragmática que pongo a tu disposición.
            </p>

            <div className={styles.pointsList}>
              <div className={styles.pointItem}>
                <CheckCircle2 size={18} className={styles.pointIcon} />
                <span>Contactos directos con notarios y agentes legales confiables.</span>
              </div>
              <div className={styles.pointItem}>
                <CheckCircle2 size={18} className={styles.pointIcon} />
                <span>Claridad absoluta sobre contratos de arrendamiento (Leasehold vs Freehold).</span>
              </div>
              <div className={styles.pointItem}>
                <CheckCircle2 size={18} className={styles.pointIcon} />
                <span>Ahorro garantizado de miles de euros en errores de visados o alquileres inflados.</span>
              </div>
            </div>

            <div className={styles.authorityBtn}>
              <Button to="/sobre-mi" variant="outline" size="md" icon={<ArrowRight size={16} />}>
                Conocer más sobre mi trayectoria
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <ServicesPreview />

      {/* Social Proof & Testimonials */}
      <section className={styles.testimonialsSection}>
        <div className={`container ${styles.testimonialsContainer}`}>
          <div className={styles.testimonialsHeader}>
            <h2 className={styles.testimonialsTitle}>Personas y proyectos ya instalados en Bali</h2>
          </div>

          <div className={styles.testimonialsGrid}>
            <Card padding="md" className={styles.testimonialCard}>
              <MessageSquareQuote size={32} className={styles.quoteIcon} />
              <p className={styles.testimonialText}>
                "Nos ahorró pagar de más por un visado equivocado y nos ayudó a revisar el contrato de alquiler de nuestra villa antes de firmar. Imprescindible para no perder dinero."
              </p>
              <div className={styles.authorInfo}>
                <span className={styles.authorName}>Carlos & Elena</span>
                <span className={styles.authorRole}>Emprendedores digitales en Canggu</span>
              </div>
            </Card>

            <Card padding="md" className={styles.testimonialCard}>
              <MessageSquareQuote size={32} className={styles.quoteIcon} />
              <p className={styles.testimonialText}>
                "La visión de gestión hotelera fue clave para entender si nuestro proyecto de hostelería tenía sentido financiero con las leyes indonesias. Cero humo, 100% pragmático."
              </p>
              <div className={styles.authorInfo}>
                <span className={styles.authorName}>Martín R.</span>
                <span className={styles.authorRole}>Inversor gastronómico</span>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className={styles.ctaBannerSection}>
        <div className={`container ${styles.ctaBannerContainer}`}>
          <div className={styles.ctaCard}>
            <h2 className={styles.ctaBannerTitle}>
              ¿Quieres evaluar tu mudanza o inversión en Bali con datos reales?
            </h2>
            <p className={styles.ctaBannerDesc}>
              Agenda una sesión estratégica 1 a 1 de 60 minutos o consulta por WhatsApp tus dudas prioritarias.
            </p>
            <div className={styles.ctaBannerActions}>
              <Button to="/servicios" variant="secondary" size="lg" icon={<ArrowRight size={18} />}>
                Ver Planes de Consultoría
              </Button>
              <Button 
                href="https://wa.me/6282235392829?text=Hola%20quiero%20hacer%20una%20consulta%20sobre%20Bali" 
                variant="white" 
                size="lg"
              >
                Escribir por WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

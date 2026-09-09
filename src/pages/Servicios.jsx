import React, { useState } from 'react';
import { Check, ChevronDown, ChevronUp, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';
import { servicesData, faqs } from '../data/services';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import SEO from '../components/seo/SEO';
import styles from './Servicios.module.css';

const serviciosSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      'name': 'Asesoría y Consultoría para Vivir e Invertir en Bali',
      'provider': {
        '@type': 'ProfessionalService',
        'name': 'Desde Bali',
        'url': 'https://desdebali.com'
      },
      'serviceType': 'Consultoría de Relocación e Inversión',
      'offers': servicesData.map(service => ({
        '@type': 'Offer',
        'name': service.title,
        'description': service.subtitle,
        'price': service.price === 'A Medida' ? '0' : service.price,
        'priceCurrency': 'EUR'
      }))
    },
    {
      '@type': 'FAQPage',
      'mainEntity': faqs.map(faq => ({
        '@type': 'Question',
        'name': faq.question,
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': faq.answer
        }
      }))
    }
  ]
};

export default function Servicios() {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className={styles.pageWrapper}>
      <SEO
        title="Planes de Consultoría y Tarifas en Bali"
        description="Conoce los planes de asesoría 1 a 1 para vivir, gestionar visados, alquilar villa o invertir en Indonesia de forma 100% legal y segura."
        pathname="/servicios"
        schema={serviciosSchema}
      />
      {/* Header */}
      <section className={styles.headerSection}>
        <div className={`container ${styles.headerContainer}`}>
          <h1 className={styles.title}>Servicios de Consultoría Especializada</h1>
          <p className={styles.subtitle}>
            Soluciones reales y aterrizadas para tu traslado o inversión en Bali. Evita errores costosos con asesoramiento basado en experiencia local directa y legalidad estricta.
          </p>
        </div>
      </section>

      {/* Pricing Grid */}
      <section className={styles.pricingSection}>
        <div className={`container ${styles.pricingContainer}`}>
          <div className={styles.grid}>
            {servicesData.map((service) => {
              const isHighlight = service.highlight;

              return (
                <Card
                  key={service.id}
                  variant={isHighlight ? 'highlight' : 'default'}
                  padding="lg"
                  hover
                  className={`${styles.planCard} ${isHighlight ? styles.highlightedCard : ''}`}
                >
                  {service.badge && (
                    <div className={styles.floatingBadge}>
                      <Badge variant="gold">{service.badge}</Badge>
                    </div>
                  )}

                  <h3 className={`${styles.cardTitle} ${isHighlight ? styles.textWhite : ''}`}>
                    {service.title}
                  </h3>
                  <p className={`${styles.cardSubtitle} ${isHighlight ? styles.textWhiteMuted : ''}`}>
                    {service.subtitle}
                  </p>

                  <div className={styles.priceRow}>
                    {service.currency && (
                      <span className={`${styles.currency} ${isHighlight ? styles.textWhite : ''}`}>
                        {service.currency}
                      </span>
                    )}
                    <span className={`${styles.price} ${isHighlight ? styles.textWhite : ''}`}>
                      {service.price}
                    </span>
                    {service.period && (
                      <span className={`${styles.period} ${isHighlight ? styles.textWhiteMuted : ''}`}>
                        {service.period}
                      </span>
                    )}
                  </div>

                  <ul className={styles.featuresList}>
                    {service.features.map((feat, idx) => (
                      <li key={idx} className={styles.featureItem}>
                        <div className={`${styles.checkCircle} ${isHighlight ? styles.checkGold : styles.checkGreen}`}>
                          <Check size={14} />
                        </div>
                        <span className={isHighlight ? styles.textWhite : styles.textDark}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className={styles.ctaWrapper}>
                    {service.paypalUrl ? (
                      <Button
                        href={service.paypalUrl}
                        variant={isHighlight ? 'secondary' : 'primary'}
                        size="lg"
                        fullWidth
                        icon={<ArrowRight size={16} />}
                      >
                        {service.ctaText}
                      </Button>
                    ) : (
                      <Button
                        to={service.ctaLink}
                        variant="outline"
                        size="lg"
                        fullWidth
                        icon={<ArrowRight size={16} />}
                      >
                        {service.ctaText}
                      </Button>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* 1:1 In-depth Section */}
      <section className={styles.detailedSection}>
        <div className={`container ${styles.detailedGrid}`}>
          <div className={styles.detailedImgWrapper}>
            <img 
              src="/assets/services-session.webp" 
              alt="Mesa de trabajo y asesoría" 
              className={styles.detailedImg} 
            />
          </div>
          <div className={styles.detailedContent}>
            <h2>¿Cómo funciona la sesión de 60 minutos?</h2>
            <p>
              Antes de la llamada, me envías un cuestionario breve con tus dudas puntuales (visados, coste de vida según tu estilo de vida, búsqueda de alquiler o proyectos de negocio).
            </p>
            <p>
              Durante la videollamada vamos directamente al grano: analizamos la viabilidad, te muestro costes reales desglosados y te alerto sobre los riesgos y trámites necesarios. Al finalizar, recibes la grabación completa y la hoja de ruta con contactos verificados.
            </p>
            <div className={styles.actionBtn}>
              <Button href="https://paypal.me/marcoslopezsapitri/95EUR" variant="primary" size="md" icon={<ArrowRight size={16} />}>
                Pagar Sesión 1:1 con PayPal (95€)
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs Accordion */}
      <section className={styles.faqSection}>
        <div className={`container ${styles.faqContainer}`}>
          <div className={styles.faqHeader}>
            <HelpCircle size={32} className={styles.faqIcon} />
            <h2>Preguntas Frecuentes</h2>
            <p>Todo lo que necesitas saber antes de contratar tu asesoría.</p>
          </div>

          <div className={styles.faqList}>
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className={`${styles.faqItem} ${openFaq === index ? styles.faqItemOpen : ''}`}
                onClick={() => toggleFaq(index)}
              >
                <div className={styles.faqQuestion}>
                  <span>{faq.question}</span>
                  {openFaq === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </div>
                {openFaq === index && (
                  <div className={styles.faqAnswer}>
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

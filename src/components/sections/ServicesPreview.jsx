import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { servicesData } from '../../data/services';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Badge from '../ui/Badge';
import styles from './ServicesPreview.module.css';

export default function ServicesPreview({ showAll = false }) {
  return (
    <section className={styles.section}>
      <div className={`container ${styles.container}`}>
        <div className={styles.header}>
          <h2 className={styles.title}>Planes y Tarifas Claros</h2>
          <p className={styles.subtitle}>
            Elige el nivel de acompañamiento exacto que necesitas para asegurar tu proyecto en Indonesia sin costes ocultos.
          </p>
        </div>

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
  );
}

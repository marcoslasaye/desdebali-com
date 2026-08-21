import React from 'react';
import { Building2, FileCheck2, Compass, ShieldAlert } from 'lucide-react';
import styles from './TrustBar.module.css';

export default function TrustBar() {
  const pillars = [
    {
      icon: <Building2 size={24} className={styles.pillarIcon} />,
      title: 'Gestión Hotelera Real',
      desc: 'Experiencia operativa diaria en contratos, personal y licencias en Bali.'
    },
    {
      icon: <FileCheck2 size={24} className={styles.pillarIcon} />,
      title: '100% Marco Legal',
      desc: 'Cero atajos riesgosos. Asesoría ajustada a la ley de inmigración indonesia.'
    },
    {
      icon: <Compass size={24} className={styles.pillarIcon} />,
      title: 'Costes Reales en Terreno',
      desc: 'Presupuestos verificados de alquiler, salud, transporte y colegios.'
    },
    {
      icon: <ShieldAlert size={24} className={styles.pillarIcon} />,
      title: 'Anti-Mitos de Influencer',
      desc: 'Información objetiva y sin filtros comerciales sobre los desafíos de vivir aquí.'
    }
  ];

  return (
    <section className={styles.section}>
      <div className={`container ${styles.container}`}>
        <div className={styles.grid}>
          {pillars.map((pillar, idx) => (
            <div key={idx} className={styles.pillarCard}>
              <div className={styles.iconCircle}>
                {pillar.icon}
              </div>
              <h3 className={styles.pillarTitle}>{pillar.title}</h3>
              <p className={styles.pillarDesc}>{pillar.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

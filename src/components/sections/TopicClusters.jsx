import React from 'react';
import { FileText, Home, Building2, ArrowRight, CheckCircle2 } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Badge from '../ui/Badge';
import styles from './TopicClusters.module.css';

const clusters = [
  {
    id: 'visados-legalidad',
    badge: 'Legalidad & Inmigración',
    badgeVariant: 'teal',
    icon: <FileText size={26} className={styles.clusterIcon} />,
    title: 'Visados y Permisos de Estancia',
    description: 'Acierta con el visado exacto según tu perfil y evita multas de inmigración o costes inflados por agencias.',
    topics: [
      'KITAS Inversor, Trabajo y Digital Nomad',
      'Visados B211A y extensiones sin salir del país',
      'Golden Visa y requisitos patrimoniales',
      'Supervisión y trámites con agentes oficiales'
    ],
    ctaText: 'Consultar sobre Visados',
    ctaLink: '/contacto?plan=exploracion'
  },
  {
    id: 'vida-alquileres',
    badge: 'Relocación & Vida',
    badgeVariant: 'gold',
    icon: <Home size={26} className={styles.clusterIcon} />,
    title: 'Alquiler de Villas, Zonas y Estilo de Vida',
    description: 'Guía práctica para aterrizar con tranquilidad, elegir la mejor zona y negociar contratos de alquiler seguros.',
    topics: [
      'Comparativa de zonas: Canggu, Ubud, Sanur, Uluwatu',
      'Revisión de contratos de alquiler y depósitos',
      'Sanidad indonesia, seguros y colegios',
      'Apertura de cuenta bancaria y licencias de conducir'
    ],
    ctaText: 'Ver Plan de Relocación',
    ctaLink: '/servicios'
  },
  {
    id: 'inversion-pma',
    badge: 'Inversión & Negocios',
    badgeVariant: 'secondary',
    icon: <Building2 size={26} className={styles.clusterIcon} />,
    title: 'Empresa PT PMA e Inversión Inmobiliaria',
    description: 'Estructuración societaria e inversión en terrenos y hostelería con conocimiento legal y operativo de primera mano.',
    topics: [
      'Constitución y requisitos de capital PT PMA',
      'Zonificación del suelo (Turística vs Agrícola)',
      'Contratos Leasehold vs Freehold en Indonesia',
      'Auditoría y modelos de negocio en hostelería'
    ],
    ctaText: 'Asesoría para Inversores',
    ctaLink: '/contacto?plan=inversion'
  }
];

export default function TopicClusters() {
  return (
    <section id="areas" className={styles.section}>
      <div className={`container ${styles.container}`}>
        <div className={styles.header}>
          <div className={styles.tagline}>Pilares de Asesoramiento</div>
          <h2 className={styles.title}>Navega por las Áreas Clave de Indonesia</h2>
          <p className={styles.subtitle}>
            Accede a información contrastada y asistencia directa en los 3 temas donde un error inicial cuesta miles de euros.
          </p>
        </div>

        <div className={styles.grid}>
          {clusters.map((cluster) => (
            <div key={cluster.id} id={cluster.id} className={styles.clusterAnchorWrapper}>
              <Card padding="lg" hover className={styles.clusterCard}>
              <div className={styles.cardTop}>
                <div className={styles.iconWrapper}>
                  {cluster.icon}
                </div>
                <Badge variant={cluster.badgeVariant}>{cluster.badge}</Badge>
              </div>

              <h3 className={styles.cardTitle}>{cluster.title}</h3>
              <p className={styles.cardDesc}>{cluster.description}</p>

              <div className={styles.topicsDivider} />

              <h4 className={styles.topicsHeader}>Temas que resolvemos:</h4>
              <ul className={styles.topicsList}>
                {cluster.topics.map((topic, index) => (
                  <li key={index} className={styles.topicItem}>
                    <CheckCircle2 size={16} className={styles.topicCheck} />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>

              <div className={styles.cardFooter}>
                <Button to={cluster.ctaLink} variant="outline" size="sm" icon={<ArrowRight size={16} />} className={styles.actionBtn}>
                  {cluster.ctaText}
                </Button>
              </div>
            </Card>
          </div>
          ))}
        </div>
      </div>
    </section>
  );
}

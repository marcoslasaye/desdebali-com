import React from 'react';
import { MessageCircle } from 'lucide-react';
import styles from './WhatsAppButton.module.css';

export default function WhatsAppButton() {
  const phoneNumber = '6281234567890'; // Número de WhatsApp para Bali (+62)
  const defaultText = encodeURIComponent('¡Hola! Me gustaría hacer una consulta sobre la asesoría para trasladarme o invertir en Bali.');
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${defaultText}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.floatButton}
      aria-label="Contactar por WhatsApp"
    >
      <div className={styles.iconWrapper}>
        <MessageCircle size={28} className={styles.icon} />
        <span className={styles.pulse}></span>
      </div>
      <span className={styles.label}>¿Hablamos por WhatsApp?</span>
    </a>
  );
}

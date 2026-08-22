import React from 'react';
import { ShieldCheck, CreditCard, ExternalLink, MessageCircle } from 'lucide-react';
import Button from '../ui/Button';
import styles from './PayPalCheckout.module.css';

export default function PayPalCheckout({ planId = 'exploracion', amount = '95', currency = 'EUR' }) {
  const paypalUrl = `https://paypal.me/marcoslopezsapitri/${amount}${currency}`;
  const whatsappMessage = encodeURIComponent(`Hola Marcos, he realizado el pago de ${amount}€ por PayPal y me gustaría coordinar la sesión.`);
  const whatsappUrl = `https://wa.me/6281234567890?text=${whatsappMessage}`;

  return (
    <div className={styles.checkoutBox}>
      <div className={styles.header}>
        <CreditCard size={20} className={styles.icon} />
        <span className={styles.title}>Pago Seguro con PayPal</span>
      </div>

      <p className={styles.amountText}>
        Importe oficial: <strong>{amount}€</strong>
      </p>

      <div className={styles.buttonWrapper}>
        <Button
          href={paypalUrl}
          variant="secondary"
          size="lg"
          fullWidth
          icon={<ExternalLink size={18} />}
        >
          Pagar {amount}€ en PayPal.Me
        </Button>
      </div>

      <div className={styles.securityNote}>
        <ShieldCheck size={14} className={styles.shield} />
        <span>Pago protegido directamente por la plataforma oficial de PayPal.</span>
      </div>

      <div className={styles.postPaymentNote}>
        <span>¿Ya realizaste el pago?</span>
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={styles.waLink}>
          <MessageCircle size={14} />
          Notificar por WhatsApp y agendar sesión
        </a>
      </div>
    </div>
  );
}

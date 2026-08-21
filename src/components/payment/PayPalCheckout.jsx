import React, { useState } from 'react';
import { ShieldCheck, CreditCard } from 'lucide-react';
import Button from '../ui/Button';
import styles from './PayPalCheckout.module.css';

/**
 * PayPal Checkout Component Placeholder (Modular for final activation)
 * Prepared to integrate @paypal/react-paypal-js or direct Smart Buttons.
 */
export default function PayPalCheckout({ planId, amount, currency = 'EUR', onPaymentSuccess }) {
  const [loading, setLoading] = useState(false);

  const handleSimulatedCheckout = () => {
    setLoading(true);
    // When ready with credentials, we mount the PayPal Buttons SDK here
    setTimeout(() => {
      setLoading(false);
      if (onPaymentSuccess) {
        onPaymentSuccess({ planId, amount, orderId: 'SIMULATED_ORDER_ID' });
      }
    }, 1000);
  };

  return (
    <div className={styles.checkoutBox}>
      <div className={styles.header}>
        <CreditCard size={20} className={styles.icon} />
        <span className={styles.title}>Pago Seguro con PayPal / Tarjeta</span>
      </div>

      <p className={styles.amountText}>
        Total a pagar: <strong>{currency === 'EUR' ? '€' : '$'}{amount}</strong>
      </p>

      <div className={styles.buttonWrapper}>
        <Button
          variant="secondary"
          size="lg"
          fullWidth
          onClick={handleSimulatedCheckout}
          disabled={loading}
        >
          {loading ? 'Procesando con PayPal...' : `Pagar ${amount}€ con PayPal`}
        </Button>
      </div>

      <div className={styles.securityNote}>
        <ShieldCheck size={14} className={styles.shield} />
        <span>Transacción encriptada y protegida por la garantía del comprador de PayPal.</span>
      </div>
    </div>
  );
}

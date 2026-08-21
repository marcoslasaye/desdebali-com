import React from 'react';
import styles from './Badge.module.css';

export default function Badge({
  children,
  variant = 'primary', // 'primary' | 'secondary' | 'outline' | 'gold'
  icon,
  className = ''
}) {
  return (
    <div className={`${styles.badge} ${styles[variant]} ${className}`}>
      {icon && <span className={styles.icon}>{icon}</span>}
      <span>{children}</span>
    </div>
  );
}

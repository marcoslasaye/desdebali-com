import React from 'react';
import styles from './Card.module.css';

export default function Card({
  children,
  variant = 'default', // 'default' | 'glass' | 'highlight' | 'flat'
  padding = 'md', // 'none' | 'sm' | 'md' | 'lg'
  hover = false,
  className = '',
  ...props
}) {
  const classNames = [
    styles.card,
    styles[variant],
    styles[`padding-${padding}`],
    hover ? styles.hoverable : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={classNames} {...props}>
      {children}
    </div>
  );
}

import React from 'react';
import styles from '@/styles/animations.module.css';
export default function IconButtonBase({ ariaLabel, size = 24, children, className = '', ...rest }){
  return (
    <button aria-label={ariaLabel} className={`${styles.iconButton} ${className}`} {...rest}>
      <span className={styles.iconWrap} style={{ width: size, height: size }}>{children}</span>
    </button>
  );
}

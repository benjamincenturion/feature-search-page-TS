'use client';
import React, { useState } from 'react';
import IconButtonBase from './IconButtonBase';
import styles from '@/styles/animations.module.css';
export default function ShareButton({ url }){
  const [ok, setOk] = useState(false);
  const share = async () => {
    const link = url || (typeof window !== 'undefined' ? window.location.href : '');
    try {
      if (navigator.share) await navigator.share({ url: link });
      else if (navigator.clipboard) await navigator.clipboard.writeText(link);
      setOk(true); setTimeout(() => setOk(false), 1200);
    } catch {}
  };
  return (
    <div className={styles.actionWrap}>
      <IconButtonBase ariaLabel="Compartir" onClick={share}>
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
          <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7a2.48 2.48 0 0 0 0-1.39l7-4.11A2.99 2.99 0 1 0 14 5a3 3 0 0 0 .04.49L7.05 9.6a3 3 0 1 0 0 4.79l6.99 4.11c-.03.16-.04.33-.04.5a3 3 0 1 0 3-3.92z"/>
        </svg>
      </IconButtonBase>
      <span className={styles.ok} aria-live="polite">{ok ? 'Copiado' : ''}</span>
    </div>
  );
}

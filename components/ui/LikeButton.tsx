'use client';
import React, { useState } from 'react';
import IconButtonBase from './IconButtonBase';
import styles from '@/styles/animations.module.css';
export default function LikeButton({ initial = 0 }){
  const [count, setCount] = useState(initial);
  const [active, setActive] = useState(false);
  const toggle = () => { setActive(v=>!v); setCount(c => (active ? Math.max(0,c-1) : c+1)); };
  return (
    <div className={styles.actionWrap}>
      <IconButtonBase ariaLabel="Dar like" onClick={toggle} className={active ? styles.active : ''}>
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
          <path d="M2 21h4V9H2v12zM22 10c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32a1 1 0 0 0-.3-.7L13 2 7.59 7.41A2 2 0 0 0 7 8.83V19a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2l1.99-7.99L22 10z" />
        </svg>
      </IconButtonBase>
      <span className={styles.count}>{count}</span>
    </div>
  );
}

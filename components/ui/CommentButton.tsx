'use client';
import React, { useState } from 'react';
import IconButtonBase from './IconButtonBase';
import styles from '@/styles/animations.module.css';
export default function CommentButton({ initial = 0, onOpen }){
  const [count, setCount] = useState(initial);
  const handle = () => { setCount(c => c + 1); onOpen && onOpen(); };
  return (
    <div className={styles.actionWrap}>
      <IconButtonBase ariaLabel="Comentar" onClick={handle}>
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
          <path d="M21 6h-18c-1.1 0-2 .9-2 2v12l4-4h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2z"/>
        </svg>
      </IconButtonBase>
      <span className={styles.count}>{count}</span>
    </div>
  );
}

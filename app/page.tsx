'use client';
import React from 'react';
import Navbar from '@/components/Navbar';
import Feed from '@/components/Feed';
import '@/styles/animations.module.css';
export default function Page(){
  return (
    <main style={{minHeight:'100vh'}}>
      <Navbar />
      <div style={{marginLeft: 100}}>
        <Feed />
      </div>
    </main>
  );
}

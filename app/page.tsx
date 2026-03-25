

'use client';
import React from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f7faf9' }}>
      <div style={{ background: '#fff', padding: 40, borderRadius: 16, boxShadow: '0 2px 16px #0001', minWidth: 340, textAlign: 'center' }}>
        <h1 style={{ fontWeight: 700, fontSize: 28, marginBottom: 32 }}>Welcome</h1>
        <button
          style={{ width: '100%', padding: 14, borderRadius: 8, background: '#295c4a', color: '#fff', fontWeight: 600, border: 'none', fontSize: 18, marginBottom: 18, cursor: 'pointer' }}
          onClick={() => router.push('/login')}
        >
          Doctor Login
        </button>
        <button
          style={{ width: '100%', padding: 14, borderRadius: 8, background: '#374151', color: '#fff', fontWeight: 600, border: 'none', fontSize: 18, cursor: 'pointer' }}
          onClick={() => router.push('/admin/login')}
        >
          Admin Login
        </button>
      </div>
    </div>
  );
}

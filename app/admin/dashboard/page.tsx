"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import AdminNav from '../../../components/admin/AdminNav';
import ProfessionalsPanel from '../../../components/admin/ProfessionalsPanel';
import AdminSettingsPanel from '../../../components/admin/AdminSettingsPanel';

export default function AdminDashboard() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('professionals');

  useEffect(() => {
    // Simple client-side admin auth check
    if (typeof window !== 'undefined' && localStorage.getItem('isAdmin') !== 'true') {
      router.replace('/admin/login');
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('isAdmin');
    router.push('/');
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f7faf9' }}>
      <div style={{ background: '#fff', padding: '20px 32px', boxShadow: '0 2px 8px #0001', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ fontWeight: 700, fontSize: 24, margin: 0 }}>Admin Dashboard</h1>
        <button
          onClick={handleLogout}
          style={{ background: '#ef4444', color: '#fff', border: 'none', borderRadius: 6, padding: '10px 20px', fontWeight: 600, cursor: 'pointer' }}
        >
          Logout
        </button>
      </div>
      <div style={{ padding: 32 }}>
        <AdminNav active={activeTab} onChange={setActiveTab} />
        {activeTab === 'professionals' && <ProfessionalsPanel />}
        {activeTab === 'admin-settings' && <AdminSettingsPanel />}
      </div>
    </div>
  );
}

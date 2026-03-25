"use client";
import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Dashboard from '@/components/dashboard/dashboard';

export default function DoctorDashboardPage() {
  const router = useRouter();

  useEffect(() => {
    // Optional: add doctor auth check here if needed
  }, [router]);

  return <Dashboard onLogout={() => router.push('/')} />;
}

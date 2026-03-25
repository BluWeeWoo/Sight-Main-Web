"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import LoginPage from '@/components/auth/login-page';
import CreateAccountPage from '@/components/auth/create-account-page';

export default function Login() {
  const [currentPage, setCurrentPage] = useState<'login' | 'signup'>('login');
  const router = useRouter();

  const handleLogin = () => {
    localStorage.setItem('isDoctor', 'true');
    router.push('/dashboard');
  };

  const handleSignUp = () => {
    setCurrentPage('signup');
  };

  if (currentPage === 'signup') {
    return (
      <CreateAccountPage 
        onBack={() => setCurrentPage('login')}
        onNext={() => {
          localStorage.setItem('isDoctor', 'true');
          router.push('/dashboard');
        }}
      />
    );
  }

  return (
    <LoginPage 
      onSignUp={handleSignUp}
      onLogin={handleLogin}
    />
  );
}

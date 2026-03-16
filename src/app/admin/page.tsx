'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { AdminAuth } from '@/lib/admin/auth';

export default function AdminPage() {
  const router = useRouter();

  useEffect(() => {
    // Verificar se está autenticado
    if (AdminAuth.isAuthenticated()) {
      router.push('/admin/dashboard');
    } else {
      router.push('/admin/login');
    }
  }, [router]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <p className="text-gray-600">Redirecionando...</p>
    </div>
  );
}

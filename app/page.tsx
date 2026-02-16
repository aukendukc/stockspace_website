'use client';

import { useEffect } from 'react';

export default function RootRedirect() {
  useEffect(() => {
    const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
    window.location.href = `${base}/en`;
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <p className="text-navy-600">Redirecting...</p>
    </div>
  );
}

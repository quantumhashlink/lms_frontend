"use client";

import TokenRefresher from '@/components/auth/token-refresher';

export default function ClientAuthProvider({ 
  children 
}: { 
  children: React.ReactNode 
}) {
  return (
    <>
      <TokenRefresher />
      {children}
    </>
  );
}

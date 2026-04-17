'use client';
import { ToastProvider } from '@varity-labs/ui-kit';

export function Providers({ children }: { children: React.ReactNode }) {
  return <ToastProvider>{children}</ToastProvider>;
}

import type { ReactNode } from 'react';

interface SimulateProps {
  children: ReactNode;
}

export function Simulate({ children }: SimulateProps) {
  return <>{children}</>;
}

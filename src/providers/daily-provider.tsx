'use client';

import { DailyProvider } from '@daily-co/daily-react';

interface DailyCallProviderProps {
  roomUrl: string;
  token: string;
  children: React.ReactNode;
}

export function DailyCallProvider({ roomUrl, token, children }: DailyCallProviderProps) {
  return (
    <DailyProvider url={roomUrl} token={token}>
      {children}
    </DailyProvider>
  );
}

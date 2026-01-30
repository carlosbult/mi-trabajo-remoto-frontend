'use client';

import { useNetwork } from '@daily-co/daily-react';
import { Signal, SignalLow, SignalMedium, SignalHigh } from 'lucide-react';
import { cn } from '@/lib/utils';

export function NetworkQualityIndicator() {
  const network = useNetwork();

  // threshold: 'good' | 'low' | 'very-low'
  // networkState: 'unknown' | 'good' | 'warning' | 'bad'
  const threshold = network?.threshold;
  const networkState = network?.networkState;

  const getIcon = () => {
    switch (threshold) {
      case 'good':
        return <SignalHigh className="h-4 w-4" />;
      case 'low':
        return <SignalMedium className="h-4 w-4" />;
      case 'very-low':
        return <SignalLow className="h-4 w-4" />;
      default:
        return <Signal className="h-4 w-4" />;
    }
  };

  const getColor = () => {
    switch (threshold) {
      case 'good':
        return 'text-green-500';
      case 'low':
        return 'text-yellow-500';
      case 'very-low':
        return 'text-red-500';
      default:
        return 'text-muted-foreground';
    }
  };

  const getLabel = () => {
    // Use networkState for more descriptive messages
    switch (networkState) {
      case 'good':
        return 'Conexion estable';
      case 'warning':
        return 'Conexion inestable';
      case 'bad':
        return 'Conexion debil';
      default:
        return 'Conectando...';
    }
  };

  return (
    <div className={cn('flex items-center gap-2 text-sm', getColor())}>
      {getIcon()}
      <span>{getLabel()}</span>
    </div>
  );
}

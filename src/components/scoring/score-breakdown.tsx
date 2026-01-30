'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

interface ScoreBreakdownProps {
  breakdown: Record<string, number>;
}

export function ScoreBreakdown({ breakdown }: ScoreBreakdownProps) {
  const formatLabel = (key: string) => {
    return key
      .replace(/_/g, ' ')
      .replace(/\b\w/g, (l) => l.toUpperCase());
  };

  const getBarColor = (value: number) => {
    if (value >= 80) return 'bg-green-500';
    if (value >= 60) return 'bg-yellow-500';
    if (value >= 40) return 'bg-orange-500';
    return 'bg-red-500';
  };

  const entries = Object.entries(breakdown).sort((a, b) => b[1] - a[1]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Desglose por Competencias</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {entries.map(([key, value]) => (
          <div key={key}>
            <div className="flex justify-between text-sm mb-1">
              <span className="font-medium">{formatLabel(key)}</span>
              <span className="text-muted-foreground">{value}/100</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${getBarColor(value)}`}
                style={{ width: `${value}%` }}
              />
            </div>
          </div>
        ))}

        {entries.length === 0 && (
          <p className="text-center text-muted-foreground py-4">
            No hay datos de desglose disponibles
          </p>
        )}
      </CardContent>
    </Card>
  );
}

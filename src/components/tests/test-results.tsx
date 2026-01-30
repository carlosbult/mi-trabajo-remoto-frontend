'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { TestResult } from '@/types';
import { CheckCircle, Lightbulb, TrendingUp } from 'lucide-react';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
} from 'recharts';

interface TestResultsProps {
  results: TestResult[];
}

// Orden optimizado para balance visual en el radar
// Alternando entre Big Five y Remote Work para distribuir uniformemente
const dimensionOrder = [
  { key: 'openness', label: 'Apertura' },
  { key: 'self_management', label: 'Autogestion' },
  { key: 'conscientiousness', label: 'Responsabilidad' },
  { key: 'communication', label: 'Comunicacion' },
  { key: 'extraversion', label: 'Extraversion' },
  { key: 'technology', label: 'Tecnologia' },
  { key: 'agreeableness', label: 'Amabilidad' },
  { key: 'time_management', label: 'Gestion del Tiempo' },
  { key: 'neuroticism', label: 'Estabilidad Emocional' },
  { key: 'adaptability', label: 'Adaptabilidad' },
];

const chartConfig = {
  value: {
    label: 'Puntuacion',
    color: 'hsl(var(--primary))',
  },
} satisfies ChartConfig;

export function TestResults({ results }: TestResultsProps) {
  return (
    <div className="space-y-4">
      {results.map((result) => {
        const scores = result.scores;
        const aiSummary = typeof scores.ai_summary === 'string' ? scores.ai_summary : null;
        const strengths = Array.isArray(scores.strengths) ? scores.strengths : [];
        const developmentAreas = Array.isArray(scores.development_areas) ? scores.development_areas : [];
        const remoteWorkFit = typeof scores.remote_work_fit === 'number' ? scores.remote_work_fit : 0;

        // Transformar scores a formato para Recharts
        const radarData = dimensionOrder.map(({ key, label }) => ({
          dimension: label,
          value: typeof scores[key] === 'number' ? scores[key] : 0,
        }));

        return (
          <Card key={result.id}>
            <CardHeader>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <CardTitle className="text-lg">{result.test_name}</CardTitle>
              </div>
              <CardDescription>
                Completado el {new Date(result.completed_at).toLocaleDateString('es-ES')}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {/* Radar Chart */}
              <div className="relative">
                <ChartContainer config={chartConfig} className="mx-auto aspect-square h-[350px] w-full">
                  <RadarChart data={radarData}>
                    <PolarGrid className="fill-muted/20 stroke-muted-foreground/20" />
                    <PolarAngleAxis
                      dataKey="dimension"
                      tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                      tickLine={false}
                    />
                    <Radar
                      name="Puntuacion"
                      dataKey="value"
                      stroke="hsl(var(--primary))"
                      fill="hsl(var(--primary))"
                      fillOpacity={0.3}
                      strokeWidth={2}
                    />
                    <ChartTooltip
                      content={
                        <ChartTooltipContent
                          formatter={(value) => (
                            <span className="font-medium">{Math.round(Number(value))}%</span>
                          )}
                        />
                      }
                    />
                  </RadarChart>
                </ChartContainer>

                {/* Score central destacado */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="text-center bg-background/80 backdrop-blur-sm rounded-full p-4 shadow-sm border">
                    <div className="text-3xl font-bold text-primary">{Math.round(remoteWorkFit)}%</div>
                    <div className="text-xs text-muted-foreground">Trabajo Remoto</div>
                  </div>
                </div>
              </div>

              {/* AI Summary */}
              {aiSummary && (
                <div className="mt-6 p-4 bg-muted rounded-lg">
                  <p className="text-sm font-medium mb-2">Resumen del Perfil</p>
                  <p className="text-sm text-muted-foreground">{aiSummary}</p>
                </div>
              )}

              {/* Strengths and Development Areas */}
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Strengths */}
                {strengths.length > 0 && (
                  <div className="p-4 bg-green-50 dark:bg-green-950/20 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="h-4 w-4 text-green-600" />
                      <p className="text-sm font-medium text-green-700 dark:text-green-400">
                        Fortalezas
                      </p>
                    </div>
                    <ul className="space-y-1">
                      {strengths.map((strength, index) => (
                        <li key={index} className="text-sm text-green-600 dark:text-green-300">
                          • {strength}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Development Areas */}
                {developmentAreas.length > 0 && (
                  <div className="p-4 bg-amber-50 dark:bg-amber-950/20 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Lightbulb className="h-4 w-4 text-amber-600" />
                      <p className="text-sm font-medium text-amber-700 dark:text-amber-400">
                        Areas de Desarrollo
                      </p>
                    </div>
                    <ul className="space-y-1">
                      {developmentAreas.map((area, index) => (
                        <li key={index} className="text-sm text-amber-600 dark:text-amber-300">
                          • {area}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

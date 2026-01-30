'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ScoreCard } from '@/components/scoring/score-card';
import { ScoreBreakdown } from '@/components/scoring/score-breakdown';
import { RecommendationBadge } from '@/components/scoring/recommendation-badge';
import { scoringApi } from '@/lib/api/scoring';
import { Score } from '@/types';
import { ROUTES } from '@/lib/constants';
import { Award, Video, ClipboardList } from 'lucide-react';

export default function ScorePage() {
  const [score, setScore] = useState<Score | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchScore = async () => {
      try {
        const data = await scoringApi.getMyScore();
        setScore(data);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchScore();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-48" />
        <div className="grid gap-6 md:grid-cols-2">
          <Skeleton className="h-64" />
          <Skeleton className="h-64" />
        </div>
      </div>
    );
  }

  if (error || !score) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Mi Score</h1>
          <p className="text-muted-foreground">Tu puntuación y recomendación final</p>
        </div>

        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Award className="h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-muted-foreground mb-2">Aún no tienes una puntuación</p>
            <p className="text-sm text-muted-foreground mb-6 text-center max-w-md">
              Completa los tests psicométricos y realiza una entrevista para obtener tu evaluación.
            </p>
            <div className="flex gap-4">
              <Button variant="outline" asChild>
                <Link href={ROUTES.TESTS}>
                  <ClipboardList className="mr-2 h-4 w-4" />
                  Ir a Tests
                </Link>
              </Button>
              <Button asChild>
                <Link href={ROUTES.INTERVIEWS}>
                  <Video className="mr-2 h-4 w-4" />
                  Ir a Entrevistas
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Mi Score</h1>
          <p className="text-muted-foreground">Tu puntuación y recomendación final</p>
        </div>
        <RecommendationBadge recommendation={score.recommendation} size="lg" />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <ScoreCard score={score.overall_score} />
        <ScoreBreakdown breakdown={score.breakdown} />
      </div>

      {score.reasoning && (
        <Card>
          <CardHeader>
            <CardTitle>Análisis del Evaluador</CardTitle>
            <CardDescription>
              Evaluación generada el{' '}
              {new Date(score.created_at).toLocaleDateString('es-ES')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground whitespace-pre-wrap">
              {score.reasoning}
            </p>
          </CardContent>
        </Card>
      )}

      <Separator />

      <Card>
        <CardHeader>
          <CardTitle>¿Qué sigue?</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground">
            Basado en tu evaluación, estos son los próximos pasos:
          </p>
          <ul className="space-y-2 text-sm">
            {score.recommendation === 'strong_yes' && (
              <>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500" />
                  Serás contactado pronto por nuestro equipo de reclutamiento
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500" />
                  Explora las ofertas disponibles que coinciden con tu perfil
                </li>
              </>
            )}
            {score.recommendation === 'yes' && (
              <>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500" />
                  Tu perfil está siendo revisado por potenciales empleadores
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-500" />
                  Considera mejorar las áreas con menor puntuación
                </li>
              </>
            )}
            {score.recommendation === 'maybe' && (
              <>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-yellow-500" />
                  Considera actualizar tu CV con más experiencia
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-yellow-500" />
                  Puedes solicitar una nueva entrevista para mejorar tu evaluación
                </li>
              </>
            )}
            {score.recommendation === 'no' && (
              <>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-500" />
                  Te recomendamos desarrollar las habilidades señaladas
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-500" />
                  Puedes volver a aplicar después de mejorar tu perfil
                </li>
              </>
            )}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}

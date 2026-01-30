'use client';

import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PsychometricTest } from '@/types';
import { Clock, ArrowRight } from 'lucide-react';
import { ROUTES } from '@/lib/constants';

interface TestCardProps {
  test: PsychometricTest;
  completed?: boolean;
}

export function TestCard({ test, completed }: TestCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <CardTitle className="text-lg">{test.name}</CardTitle>
          {completed && <Badge variant="secondary">Completado</Badge>}
        </div>
        <CardDescription>{test.description}</CardDescription>
      </CardHeader>
      <CardContent>
        {test.duration_minutes && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>{test.duration_minutes} minutos</span>
          </div>
        )}
        <p className="text-sm text-muted-foreground mt-2">
          {test.questions?.length || 0} preguntas
        </p>
      </CardContent>
      <CardFooter>
        <Button
          variant={completed ? 'outline' : 'default'}
          className="w-full"
          asChild
        >
          <Link href={ROUTES.TEST_DETAIL(test.id)}>
            {completed ? 'Ver Detalles' : 'Iniciar Test'}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

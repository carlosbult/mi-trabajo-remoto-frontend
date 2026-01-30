'use client';

import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Interview } from '@/types';
import { Calendar, Clock, Video, ArrowRight } from 'lucide-react';
import { ROUTES } from '@/lib/constants';

interface InterviewCardProps {
  interview: Interview;
}

const statusColors: Record<string, string> = {
  scheduled: 'bg-blue-500',
  in_progress: 'bg-yellow-500',
  completed: 'bg-green-500',
  cancelled: 'bg-red-500',
};

const statusLabels: Record<string, string> = {
  scheduled: 'Programada',
  in_progress: 'En Progreso',
  completed: 'Completada',
  cancelled: 'Cancelada',
};

export function InterviewCard({ interview }: InterviewCardProps) {
  const scheduledDate = new Date(interview.scheduled_at);
  const isPast = scheduledDate < new Date();
  const canJoin = interview.status === 'scheduled' || interview.status === 'in_progress';

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <CardTitle className="text-lg">Entrevista #{interview.id}</CardTitle>
          <Badge className={statusColors[interview.status]}>
            {statusLabels[interview.status]}
          </Badge>
        </div>
        <CardDescription>
          <div className="flex items-center gap-4 mt-2">
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {scheduledDate.toLocaleDateString('es-ES', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {scheduledDate.toLocaleTimeString('es-ES', {
                hour: '2-digit',
                minute: '2-digit',
              })}
            </div>
          </div>
        </CardDescription>
      </CardHeader>
      <CardContent>
        {interview.duration_seconds && interview.status === 'completed' && (
          <p className="text-sm text-muted-foreground">
            Duración: {Math.round(interview.duration_seconds / 60)} minutos
          </p>
        )}
      </CardContent>
      <CardFooter className="flex gap-2">
        {canJoin && !isPast && (
          <Button className="flex-1" asChild>
            <Link href={ROUTES.INTERVIEW_ROOM(interview.id)}>
              <Video className="mr-2 h-4 w-4" />
              Entrar a Sala
            </Link>
          </Button>
        )}
        <Button variant="outline" asChild>
          <Link href={ROUTES.INTERVIEW_DETAIL(interview.id)}>
            Ver Detalles
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

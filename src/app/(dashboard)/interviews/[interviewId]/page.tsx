'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { toast } from 'sonner';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { interviewsApi } from '@/lib/api/interviews';
import { Interview, TranscriptResponse } from '@/types';
import { ROUTES } from '@/lib/constants';
import { ArrowLeft, Calendar, Clock, Video, FileText } from 'lucide-react';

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

export default function InterviewDetailPage() {
  const params = useParams();
  const router = useRouter();
  const interviewId = Number(params.interviewId);

  const [interview, setInterview] = useState<Interview | null>(null);
  const [transcript, setTranscript] = useState<TranscriptResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const interviews = await interviewsApi.getMyInterviews();
        const found = interviews.find((i) => i.id === interviewId);

        if (found) {
          setInterview(found);

          if (found.status === 'completed') {
            try {
              const transcriptData = await interviewsApi.getTranscript(interviewId);
              setTranscript(transcriptData);
            } catch {
              // Transcript might not be available
            }
          }
        } else {
          toast.error('Entrevista no encontrada');
          router.push(ROUTES.INTERVIEWS);
        }
      } catch (error) {
        toast.error('Error al cargar la entrevista');
        router.push(ROUTES.INTERVIEWS);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [interviewId, router]);

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <Skeleton className="h-8 w-32" />
        <Skeleton className="h-64" />
      </div>
    );
  }

  if (!interview) return null;

  const scheduledDate = new Date(interview.scheduled_at);
  const canJoin = interview.status === 'scheduled' || interview.status === 'in_progress';

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Button variant="ghost" onClick={() => router.push(ROUTES.INTERVIEWS)}>
        <ArrowLeft className="mr-2 h-4 w-4" />
        Volver a Entrevistas
      </Button>

      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-2xl">Entrevista #{interview.id}</CardTitle>
              <CardDescription>Detalles de tu entrevista</CardDescription>
            </div>
            <Badge className={statusColors[interview.status]}>
              {statusLabels[interview.status]}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex items-center gap-3">
              <Calendar className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Fecha</p>
                <p className="font-medium">
                  {scheduledDate.toLocaleDateString('es-ES', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Hora</p>
                <p className="font-medium">
                  {scheduledDate.toLocaleTimeString('es-ES', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
            </div>
          </div>

          {interview.duration_seconds && (
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Duración</p>
                <p className="font-medium">
                  {Math.round(interview.duration_seconds / 60)} minutos
                </p>
              </div>
            </div>
          )}

          {canJoin && (
            <>
              <Separator />
              <Button className="w-full" asChild>
                <Link href={ROUTES.INTERVIEW_ROOM(interview.id)}>
                  <Video className="mr-2 h-4 w-4" />
                  Entrar a la Sala
                </Link>
              </Button>
            </>
          )}
        </CardContent>
      </Card>

      {transcript && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Transcripción
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm max-w-none">
              <p className="whitespace-pre-wrap text-muted-foreground">
                {transcript.text || 'Transcripción no disponible'}
              </p>
            </div>

            {transcript.analysis && Object.keys(transcript.analysis).length > 0 && (
              <>
                <Separator className="my-6" />
                <h4 className="font-semibold mb-4">Análisis</h4>
                <pre className="text-xs bg-muted p-4 rounded-lg overflow-auto">
                  {JSON.stringify(transcript.analysis, null, 2)}
                </pre>
              </>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}

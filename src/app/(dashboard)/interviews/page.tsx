'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { InterviewCard } from '@/components/interviews/interview-card';
import { interviewsApi } from '@/lib/api/interviews';
import { Interview } from '@/types';
import { ROUTES } from '@/lib/constants';
import { Plus, Video } from 'lucide-react';

export default function InterviewsPage() {
  const [interviews, setInterviews] = useState<Interview[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInterviews = async () => {
      try {
        const data = await interviewsApi.getMyInterviews();
        setInterviews(data);
      } catch (error) {
        console.error('Error fetching interviews:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchInterviews();
  }, []);

  const upcomingInterviews = interviews.filter(
    (i) => i.status === 'scheduled' || i.status === 'in_progress'
  );
  const pastInterviews = interviews.filter(
    (i) => i.status === 'completed' || i.status === 'cancelled'
  );

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-48" />
        <div className="grid gap-6 md:grid-cols-2">
          {[1, 2].map((i) => (
            <Skeleton key={i} className="h-48" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Mis Entrevistas</h1>
          <p className="text-muted-foreground">Gestiona tus entrevistas con IA</p>
        </div>
        <Button asChild>
          <Link href={ROUTES.INTERVIEW_SCHEDULE}>
            <Plus className="mr-2 h-4 w-4" />
            Programar Entrevista
          </Link>
        </Button>
      </div>

      {interviews.length === 0 ? (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Video className="h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-muted-foreground mb-4">No tienes entrevistas programadas</p>
            <Button asChild>
              <Link href={ROUTES.INTERVIEW_SCHEDULE}>Programar mi Primera Entrevista</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-8">
          {upcomingInterviews.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold mb-4">Próximas Entrevistas</h2>
              <div className="grid gap-6 md:grid-cols-2">
                {upcomingInterviews.map((interview) => (
                  <InterviewCard key={interview.id} interview={interview} />
                ))}
              </div>
            </div>
          )}

          {pastInterviews.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold mb-4">Entrevistas Pasadas</h2>
              <div className="grid gap-6 md:grid-cols-2">
                {pastInterviews.map((interview) => (
                  <InterviewCard key={interview.id} interview={interview} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

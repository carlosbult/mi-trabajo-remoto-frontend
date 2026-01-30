'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import { useAuthStore } from '@/stores/auth-store';
import { candidatesApi } from '@/lib/api/candidates';
import { Candidate } from '@/types';
import { ROUTES, CANDIDATE_STATUS_LABELS, CANDIDATE_STATUS_COLORS } from '@/lib/constants';
import { FileText, ClipboardList, Video, Award, ArrowRight } from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAuthStore();
  const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCandidate = async () => {
      try {
        const data = await candidatesApi.getMyProfile();
        setCandidate(data);
      } catch {
        // Candidate might not exist yet
      } finally {
        setLoading(false);
      }
    };
    fetchCandidate();
  }, []);

  const getProgressPercentage = () => {
    if (!candidate) return 0;
    const statusOrder = [
      'registered',
      'cv_uploaded',
      'test_completed',
      'interview_scheduled',
      'interview_completed',
      'scored',
      'certified',
    ];
    const index = statusOrder.indexOf(candidate.status);
    return Math.round(((index + 1) / statusOrder.length) * 100);
  };

  const quickActions = [
    {
      title: 'Subir CV',
      description: 'Sube tu curriculum para comenzar',
      icon: FileText,
      href: ROUTES.PROFILE,
      color: 'text-blue-500',
    },
    {
      title: 'Realizar Tests',
      description: 'Completa los tests psicométricos',
      icon: ClipboardList,
      href: ROUTES.TESTS,
      color: 'text-yellow-500',
    },
    {
      title: 'Entrevistas',
      description: 'Agenda tu entrevista con IA',
      icon: Video,
      href: ROUTES.INTERVIEWS,
      color: 'text-purple-500',
    },
    {
      title: 'Ver Score',
      description: 'Consulta tu puntuación final',
      icon: Award,
      href: ROUTES.SCORE,
      color: 'text-green-500',
    },
  ];

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-64" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-40" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Bienvenido, {user?.username}</h1>
        <p className="text-muted-foreground mt-1">
          Aquí puedes gestionar tu perfil y seguir tu progreso
        </p>
      </div>

      {candidate && (
        <Card>
          <CardHeader>
            <CardTitle>Tu Progreso</CardTitle>
            <CardDescription>Estado actual de tu proceso de certificación</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <Badge className={CANDIDATE_STATUS_COLORS[candidate.status]}>
                {CANDIDATE_STATUS_LABELS[candidate.status]}
              </Badge>
              <span className="text-sm text-muted-foreground">{getProgressPercentage()}% completado</span>
            </div>
            <Progress value={getProgressPercentage()} className="h-2" />
          </CardContent>
        </Card>
      )}

      {!candidate && (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-10">
            <p className="text-muted-foreground mb-4">
              Aún no has creado tu perfil de candidato
            </p>
            <Button asChild>
              <Link href={ROUTES.PROFILE}>Crear Perfil</Link>
            </Button>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {quickActions.map((action) => (
          <Card key={action.title} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <action.icon className={`h-8 w-8 ${action.color}`} />
              <CardTitle className="text-lg">{action.title}</CardTitle>
              <CardDescription>{action.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="ghost" className="w-full justify-between" asChild>
                <Link href={action.href}>
                  Ir <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

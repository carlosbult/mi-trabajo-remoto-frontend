'use client';

import { useEffect, useState } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ProfileForm } from '@/components/candidate/profile-form';
import { CVUpload } from '@/components/candidate/cv-upload';
import { CVParsedView } from '@/components/candidate/cv-parsed-view';
import { candidatesApi } from '@/lib/api/candidates';
import { cvApi } from '@/lib/api/cv';
import { Candidate, CVParsedResponse } from '@/types';
import { CANDIDATE_STATUS_LABELS, CANDIDATE_STATUS_COLORS } from '@/lib/constants';

export default function ProfilePage() {
  const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [parsedCV, setParsedCV] = useState<CVParsedResponse | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const candidateData = await candidatesApi.getMyProfile();
      setCandidate(candidateData);

      if (candidateData.cv_url) {
        try {
          const cvData = await cvApi.getParsedCV();
          setParsedCV(cvData);
        } catch {
          // CV might not be parsed yet
        }
      }
    } catch {
      // Candidate might not exist
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleProfileSuccess = (updatedCandidate: Candidate) => {
    setCandidate(updatedCandidate);
  };

  const handleCVUploadSuccess = () => {
    fetchData();
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-48" />
        <div className="grid gap-6 lg:grid-cols-2">
          <Skeleton className="h-96" />
          <Skeleton className="h-96" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Mi Perfil</h1>
          <p className="text-muted-foreground">Gestiona tu información y curriculum</p>
        </div>
        {candidate && (
          <Badge className={CANDIDATE_STATUS_COLORS[candidate.status]}>
            {CANDIDATE_STATUS_LABELS[candidate.status]}
          </Badge>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <ProfileForm candidate={candidate} onSuccess={handleProfileSuccess} />

          {candidate && (
            <Card>
              <CardHeader>
                <CardTitle>Información del Perfil</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Nombre:</span>
                  <span className="font-medium">{candidate.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">País:</span>
                  <span className="font-medium">{candidate.country}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Zona Horaria:</span>
                  <span className="font-medium">{candidate.timezone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Registrado:</span>
                  <span className="font-medium">
                    {new Date(candidate.created_at).toLocaleDateString('es-ES')}
                  </span>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-6">
          {candidate && (
            <CVUpload currentCvUrl={candidate.cv_url} onUploadSuccess={handleCVUploadSuccess} />
          )}

          {parsedCV && <CVParsedView data={parsedCV} />}
        </div>
      </div>
    </div>
  );
}

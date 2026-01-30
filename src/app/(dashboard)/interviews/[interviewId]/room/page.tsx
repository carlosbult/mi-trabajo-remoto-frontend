'use client';

import { useEffect, useState, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';

import { DailyCallProvider } from '@/providers/daily-provider';
import { VideoRoom } from '@/components/interviews/video-room/video-room';
import { PreJoinPreview } from '@/components/interviews/video-room/pre-join-preview';
import { interviewsApi } from '@/lib/api/interviews';
import { ROUTES } from '@/lib/constants';

interface JoinSettings {
  audioEnabled: boolean;
  videoEnabled: boolean;
}

export default function InterviewRoomPage() {
  const params = useParams();
  const router = useRouter();
  const interviewId = Number(params.interviewId);

  const [roomUrl, setRoomUrl] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [joined, setJoined] = useState(false);
  const [joinSettings, setJoinSettings] = useState<JoinSettings>({
    audioEnabled: true,
    videoEnabled: true,
  });

  useEffect(() => {
    const fetchRoomData = async () => {
      try {
        const data = await interviewsApi.joinInterview(interviewId);
        setRoomUrl(data.room_url);
        setToken(data.token);
      } catch (error) {
        toast.error(
          error instanceof Error ? error.message : 'Error al unirse a la sala'
        );
        router.push(ROUTES.INTERVIEWS);
      } finally {
        setLoading(false);
      }
    };
    fetchRoomData();
  }, [interviewId, router]);

  const handleStartBot = useCallback(async () => {
    try {
      await interviewsApi.startBot(interviewId);
      toast.success('Entrevistador IA iniciado');
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : 'Error al iniciar el bot'
      );
      throw error;
    }
  }, [interviewId]);

  const handleJoin = useCallback((settings: JoinSettings) => {
    setJoinSettings(settings);
    setJoined(true);
  }, []);

  const handleLeave = useCallback(() => {
    router.push(ROUTES.INTERVIEW_DETAIL(interviewId));
  }, [router, interviewId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Conectando a la sala...</p>
        </div>
      </div>
    );
  }

  if (!roomUrl || !token) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">No se pudo conectar a la sala</p>
      </div>
    );
  }

  if (!joined) {
    return <PreJoinPreview onStartBot={handleStartBot} onJoin={handleJoin} />;
  }

  return (
    <DailyCallProvider roomUrl={roomUrl} token={token}>
      <VideoRoom
        onLeave={handleLeave}
        initialAudioEnabled={joinSettings.audioEnabled}
        initialVideoEnabled={joinSettings.videoEnabled}
      />
    </DailyCallProvider>
  );
}

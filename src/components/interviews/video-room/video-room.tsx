'use client';

import { useEffect, useState } from 'react';
import {
  useDaily,
  useLocalParticipant,
  useParticipantIds,
  useDailyEvent,
  DailyAudio,
} from '@daily-co/daily-react';
import { Loader2 } from 'lucide-react';
import { ParticipantTile } from './participant-tile';
import { ControlsBar } from './controls-bar';
import { NetworkQualityIndicator } from './network-quality';
import { Button } from '@/components/ui/button';

interface VideoRoomProps {
  onLeave: () => void;
  initialAudioEnabled?: boolean;
  initialVideoEnabled?: boolean;
}

export function VideoRoom({
  onLeave,
  initialAudioEnabled = true,
  initialVideoEnabled = true,
}: VideoRoomProps) {
  const daily = useDaily();
  const localParticipant = useLocalParticipant();
  const remoteParticipantIds = useParticipantIds({ filter: 'remote' });

  const [isJoining, setIsJoining] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isAudioEnabled, setIsAudioEnabled] = useState(initialAudioEnabled);
  const [isVideoEnabled, setIsVideoEnabled] = useState(initialVideoEnabled);

  // Auto-join when component mounts
  useEffect(() => {
    if (!daily) return;

    const joinCall = async () => {
      try {
        await daily.join({
          startVideoOff: !initialVideoEnabled,
          startAudioOff: !initialAudioEnabled,
        });
        setIsJoining(false);
      } catch (err) {
        console.error('Error joining call:', err);
        setError(err instanceof Error ? err.message : 'Error al unirse a la sala');
        setIsJoining(false);
      }
    };

    joinCall();
  }, [daily, initialAudioEnabled, initialVideoEnabled]);

  // Event listener for errors
  useDailyEvent('error', (event) => {
    console.error('Daily error:', event);
    if (event?.errorMsg) {
      setError(event.errorMsg);
    }
  });

  // Toggle functions
  const toggleAudio = () => {
    if (!daily) return;
    const newState = !isAudioEnabled;
    daily.setLocalAudio(newState);
    setIsAudioEnabled(newState);
  };

  const toggleVideo = () => {
    if (!daily) return;
    const newState = !isVideoEnabled;
    daily.setLocalVideo(newState);
    setIsVideoEnabled(newState);
  };

  const handleLeave = async () => {
    if (daily) {
      await daily.leave();
    }
    onLeave();
  };

  // Loading state
  if (isJoining) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Conectando a la sala...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-red-500">Error: {error}</p>
          <Button variant="outline" onClick={onLeave}>
            Volver
          </Button>
        </div>
      </div>
    );
  }

  const allParticipantIds = localParticipant
    ? [localParticipant.session_id, ...remoteParticipantIds]
    : remoteParticipantIds;

  const gridCols =
    allParticipantIds.length === 1
      ? 'grid-cols-1 max-w-2xl mx-auto'
      : allParticipantIds.length === 2
        ? 'grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto'
        : 'grid-cols-2 lg:grid-cols-3';

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* CRITICAL: Required for hearing remote participants (AI bot) */}
      <DailyAudio />

      {/* Header with network quality indicator */}
      <div className="sticky top-0 bg-background/95 backdrop-blur border-b p-3 flex justify-between items-center z-10">
        <h2 className="font-semibold">Entrevista en curso</h2>
        <NetworkQualityIndicator />
      </div>

      {/* Participants grid */}
      <div className="p-4">
        <div className={`grid gap-4 ${gridCols}`}>
          {allParticipantIds.map((id) => (
            <ParticipantTile key={id} sessionId={id} />
          ))}
        </div>

        {allParticipantIds.length === 0 && (
          <div className="flex items-center justify-center h-64">
            <p className="text-muted-foreground">Esperando participantes...</p>
          </div>
        )}
      </div>

      <ControlsBar
        isAudioEnabled={isAudioEnabled}
        isVideoEnabled={isVideoEnabled}
        onToggleAudio={toggleAudio}
        onToggleVideo={toggleVideo}
        onLeave={handleLeave}
      />
    </div>
  );
}

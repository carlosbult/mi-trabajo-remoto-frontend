'use client';

import { useParticipant, DailyVideo } from '@daily-co/daily-react';
import { Mic, MicOff, Video, VideoOff } from 'lucide-react';

interface ParticipantTileProps {
  sessionId: string;
}

export function ParticipantTile({ sessionId }: ParticipantTileProps) {
  const participant = useParticipant(sessionId);

  if (!participant) return null;

  const isLocal = participant.local;
  const hasAudio = participant.tracks?.audio?.state === 'playable';
  const hasVideo = participant.tracks?.video?.state === 'playable';

  return (
    <div className="relative rounded-lg overflow-hidden bg-muted aspect-video">
      {hasVideo ? (
        <DailyVideo
          sessionId={sessionId}
          mirror={isLocal}
          type="video"
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-muted">
          <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center">
            <span className="text-2xl font-bold text-primary">
              {(participant.user_name || 'G').charAt(0).toUpperCase()}
            </span>
          </div>
        </div>
      )}

      <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between">
        <div className="bg-black/60 px-2 py-1 rounded text-sm text-white">
          {participant.user_name || (isLocal ? 'Tú' : 'Participante')}
          {isLocal && ' (Tú)'}
        </div>
        <div className="flex gap-1">
          {!hasAudio && (
            <div className="bg-red-500 p-1 rounded">
              <MicOff className="h-3 w-3 text-white" />
            </div>
          )}
          {!hasVideo && (
            <div className="bg-red-500 p-1 rounded">
              <VideoOff className="h-3 w-3 text-white" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

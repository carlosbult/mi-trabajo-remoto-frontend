'use client';

import { useCallback } from 'react';
import {
  useDaily,
  useLocalParticipant,
  useParticipantIds,
  useMeetingState,
} from '@daily-co/daily-react';

export function useDailyCall() {
  const daily = useDaily();
  const localParticipant = useLocalParticipant();
  const participantIds = useParticipantIds({ filter: 'remote' });
  const meetingState = useMeetingState();

  // Read real state from Daily instead of local state
  const isAudioEnabled = localParticipant?.audio ?? true;
  const isVideoEnabled = localParticipant?.video ?? true;

  const join = useCallback(
    async (options?: { startVideoOff?: boolean; startAudioOff?: boolean }) => {
      if (!daily) return;
      try {
        await daily.join(options);
      } catch (error) {
        console.error('Error joining call:', error);
        throw error;
      }
    },
    [daily]
  );

  const leave = useCallback(async () => {
    if (!daily) return;
    try {
      await daily.leave();
    } catch (error) {
      console.error('Error leaving call:', error);
    }
  }, [daily]);

  const toggleAudio = useCallback(() => {
    if (!daily || !localParticipant) return;
    daily.setLocalAudio(!isAudioEnabled);
  }, [daily, localParticipant, isAudioEnabled]);

  const toggleVideo = useCallback(() => {
    if (!daily || !localParticipant) return;
    daily.setLocalVideo(!isVideoEnabled);
  }, [daily, localParticipant, isVideoEnabled]);

  return {
    daily,
    localParticipant,
    participantIds,
    meetingState,
    isAudioEnabled,
    isVideoEnabled,
    join,
    leave,
    toggleAudio,
    toggleVideo,
    isJoined: meetingState === 'joined-meeting',
    isJoining: meetingState === 'joining-meeting',
    isLeft: meetingState === 'left-meeting',
  };
}

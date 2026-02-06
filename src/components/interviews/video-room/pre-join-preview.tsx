'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { Camera, CameraOff, Mic, MicOff, Bot, Loader2, AlertCircle, RefreshCw, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { interviewsApi } from '@/lib/api/interviews';

interface PreJoinPreviewProps {
  interviewId: number;
  onJoin: (settings: { audioEnabled: boolean; videoEnabled: boolean }) => void;
  onStartBot: () => Promise<{ success: boolean; message?: string }>;
}

type BotState = 'idle' | 'starting' | 'polling' | 'connected' | 'error';

export function PreJoinPreview({ interviewId, onJoin, onStartBot }: PreJoinPreviewProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const animationIdRef = useRef<number | null>(null);
  const pollingIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const [stream, setStream] = useState<MediaStream | null>(null);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [videoEnabled, setVideoEnabled] = useState(true);
  const [audioLevel, setAudioLevel] = useState(0);
  const [devices, setDevices] = useState<{
    audio: MediaDeviceInfo[];
    video: MediaDeviceInfo[];
  }>({
    audio: [],
    video: [],
  });
  const [selectedAudio, setSelectedAudio] = useState<string>('');
  const [selectedVideo, setSelectedVideo] = useState<string>('');
  const [permissionError, setPermissionError] = useState<string | null>(null);

  // Bot state management
  const [botState, setBotState] = useState<BotState>('idle');
  const [botError, setBotError] = useState<string | null>(null);
  const [pollingAttempts, setPollingAttempts] = useState(0);
  const [isResetting, setIsResetting] = useState(false);
  const MAX_POLLING_ATTEMPTS = 15; // 15 attempts * 2 seconds = 30 seconds max

  // Cleanup polling on unmount
  useEffect(() => {
    return () => {
      if (pollingIntervalRef.current) {
        clearInterval(pollingIntervalRef.current);
      }
    };
  }, []);

  // Get available devices
  useEffect(() => {
    const getDevices = async () => {
      try {
        // Request permissions first
        const tempStream = await navigator.mediaDevices.getUserMedia({
          audio: true,
          video: true,
        });
        tempStream.getTracks().forEach((track) => track.stop());

        const deviceList = await navigator.mediaDevices.enumerateDevices();
        const audioDevices = deviceList.filter((d) => d.kind === 'audioinput');
        const videoDevices = deviceList.filter((d) => d.kind === 'videoinput');

        setDevices({
          audio: audioDevices,
          video: videoDevices,
        });

        // Set default devices
        if (audioDevices.length > 0 && !selectedAudio) {
          setSelectedAudio(audioDevices[0].deviceId);
        }
        if (videoDevices.length > 0 && !selectedVideo) {
          setSelectedVideo(videoDevices[0].deviceId);
        }
      } catch (err) {
        console.error('Error getting devices:', err);
        setPermissionError('No se pudo acceder a la camara/microfono');
      }
    };
    getDevices();
  }, []);

  // Start video preview
  useEffect(() => {
    const startPreview = async () => {
      try {
        // Stop previous stream
        if (stream) {
          stream.getTracks().forEach((track) => track.stop());
        }

        if (!audioEnabled && !videoEnabled) {
          setStream(null);
          if (videoRef.current) {
            videoRef.current.srcObject = null;
          }
          return;
        }

        const constraints: MediaStreamConstraints = {
          audio: audioEnabled
            ? selectedAudio
              ? { deviceId: { exact: selectedAudio } }
              : true
            : false,
          video: videoEnabled
            ? selectedVideo
              ? { deviceId: { exact: selectedVideo } }
              : true
            : false,
        };

        const newStream = await navigator.mediaDevices.getUserMedia(constraints);
        setStream(newStream);

        if (videoRef.current && videoEnabled) {
          videoRef.current.srcObject = newStream;
        }
      } catch (err) {
        console.error('Error starting preview:', err);
      }
    };

    startPreview();

    return () => {
      stream?.getTracks().forEach((track) => track.stop());
    };
  }, [audioEnabled, videoEnabled, selectedAudio, selectedVideo]);

  // Audio level monitor
  useEffect(() => {
    if (!stream || !audioEnabled) {
      setAudioLevel(0);
      return;
    }

    const audioTrack = stream.getAudioTracks()[0];
    if (!audioTrack) {
      setAudioLevel(0);
      return;
    }

    const audioContext = new AudioContext();
    audioContextRef.current = audioContext;
    const analyser = audioContext.createAnalyser();
    const microphone = audioContext.createMediaStreamSource(stream);
    microphone.connect(analyser);
    analyser.fftSize = 256;

    const dataArray = new Uint8Array(analyser.frequencyBinCount);

    const updateLevel = () => {
      analyser.getByteFrequencyData(dataArray);
      const avg = dataArray.reduce((a, b) => a + b, 0) / dataArray.length;
      setAudioLevel(Math.min(100, avg * 2));
      animationIdRef.current = requestAnimationFrame(updateLevel);
    };

    updateLevel();

    return () => {
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
        animationIdRef.current = null;
      }
      // Only close if not already closed
      if (audioContext.state !== 'closed') {
        audioContext.close().catch(() => {
          // Ignore errors if already closed
        });
      }
      audioContextRef.current = null;
    };
  }, [stream, audioEnabled]);

  // Poll for bot connection status
  const pollBotStatus = useCallback(async () => {
    console.log('[DEBUG] pollBotStatus - Polling...');
    try {
      const status = await interviewsApi.getBotStatus(interviewId);
      console.log('[DEBUG] pollBotStatus - Response:', status);

      if (status.bot_connected) {
        console.log('[DEBUG] pollBotStatus - Bot connected!');
        // Bot is connected!
        if (pollingIntervalRef.current) {
          clearInterval(pollingIntervalRef.current);
          pollingIntervalRef.current = null;
        }
        setBotState('connected');
        setPollingAttempts(0);
        return;
      }

      if (status.interview_status === 'error') {
        // Interview has error status
        if (pollingIntervalRef.current) {
          clearInterval(pollingIntervalRef.current);
          pollingIntervalRef.current = null;
        }
        setBotState('error');
        setBotError(status.error_message || 'El bot no pudo conectarse');
        setPollingAttempts(0);
        return;
      }

      // Still waiting...
      setPollingAttempts((prev) => {
        const newAttempts = prev + 1;
        if (newAttempts >= MAX_POLLING_ATTEMPTS) {
          // Max attempts reached
          if (pollingIntervalRef.current) {
            clearInterval(pollingIntervalRef.current);
            pollingIntervalRef.current = null;
          }
          setBotState('error');
          setBotError('El bot no pudo conectarse a tiempo. Intenta de nuevo.');
        }
        return newAttempts;
      });
    } catch (error) {
      console.error('[DEBUG] pollBotStatus - Error:', error);
      // Don't stop polling on network errors, let it retry
    }
  }, [interviewId]);

  const handleStartBot = async () => {
    console.log('[DEBUG] handleStartBot - Starting');
    setBotState('starting');
    setBotError(null);
    setPollingAttempts(0);

    try {
      console.log('[DEBUG] handleStartBot - Calling onStartBot()...');
      const result = await onStartBot();
      console.log('[DEBUG] handleStartBot - Result:', result);

      if (!result.success) {
        console.log('[DEBUG] handleStartBot - Failed:', result.message);
        setBotState('error');
        setBotError(result.message || 'Error al iniciar el bot');
        return;
      }

      // Start polling for bot connection
      console.log('[DEBUG] handleStartBot - Starting polling, setting state to polling');
      setBotState('polling');

      // Clear any existing interval
      if (pollingIntervalRef.current) {
        clearInterval(pollingIntervalRef.current);
      }

      // Poll immediately, then every 2 seconds
      console.log('[DEBUG] handleStartBot - Calling initial pollBotStatus');
      pollBotStatus();
      console.log('[DEBUG] handleStartBot - Setting up polling interval');
      pollingIntervalRef.current = setInterval(pollBotStatus, 2000);
    } catch (error) {
      console.error('[DEBUG] handleStartBot - Error:', error);
      setBotState('error');
      setBotError('Error inesperado al iniciar el bot');
    }
  };

  const handleRetry = () => {
    setBotState('idle');
    setBotError(null);
    setPollingAttempts(0);
  };

  const handleResetInterview = async () => {
    setIsResetting(true);
    try {
      const result = await interviewsApi.resetInterview(interviewId);
      if (result.success) {
        setBotState('idle');
        setBotError(null);
        setPollingAttempts(0);
      } else {
        setBotError(result.message);
      }
    } catch (error) {
      console.error('Error resetting interview:', error);
      setBotError('Error al reiniciar la entrevista');
    } finally {
      setIsResetting(false);
    }
  };

  const handleJoin = () => {
    // Stop preview stream before joining
    stream?.getTracks().forEach((track) => track.stop());
    if (animationIdRef.current) {
      cancelAnimationFrame(animationIdRef.current);
      animationIdRef.current = null;
    }
    if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
      audioContextRef.current.close().catch(() => {
        // Ignore errors if already closed
      });
      audioContextRef.current = null;
    }
    // Clear polling
    if (pollingIntervalRef.current) {
      clearInterval(pollingIntervalRef.current);
      pollingIntervalRef.current = null;
    }
    onJoin({ audioEnabled, videoEnabled });
  };

  // Render bot status message
  const renderBotStatus = () => {
    switch (botState) {
      case 'starting':
        return (
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Iniciando el entrevistador IA...</span>
          </div>
        );
      case 'polling':
        return (
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Conectando al entrevistador IA... ({pollingAttempts}/{MAX_POLLING_ATTEMPTS})</span>
          </div>
        );
      case 'connected':
        return (
          <p className="text-center text-sm text-green-600">
            El entrevistador IA esta listo. Puedes unirte a la sala.
          </p>
        );
      case 'error':
        return (
          <div className="space-y-2">
            <div className="flex items-center justify-center gap-2 text-sm text-red-600">
              <AlertCircle className="h-4 w-4" />
              <span>{botError}</span>
            </div>
            <div className="flex justify-center gap-2">
              <Button variant="outline" size="sm" onClick={handleRetry}>
                <RefreshCw className="mr-2 h-4 w-4" />
                Reintentar
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleResetInterview}
                disabled={isResetting}
              >
                <RotateCcw className="h-4 w-4 mr-2" />
                {isResetting ? 'Reiniciando...' : 'Reiniciar Entrevista'}
              </Button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-muted/30">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle>Configurar Audio y Video</CardTitle>
          <CardDescription>
            Verifica tu camara y microfono antes de unirte a la entrevista
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Video preview */}
          <div className="relative aspect-video bg-muted rounded-lg overflow-hidden">
            {videoEnabled && !permissionError ? (
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover scale-x-[-1]"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <CameraOff className="h-16 w-16 text-muted-foreground" />
                {permissionError && (
                  <p className="absolute bottom-4 text-sm text-red-500">
                    {permissionError}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Audio level indicator */}
          {audioEnabled && (
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Mic className="h-4 w-4" />
                <span className="text-sm">Nivel de microfono</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-green-500 transition-all duration-75"
                  style={{ width: `${audioLevel}%` }}
                />
              </div>
            </div>
          )}

          {/* Device selectors */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Microfono</label>
              <Select value={selectedAudio} onValueChange={setSelectedAudio}>
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar microfono" />
                </SelectTrigger>
                <SelectContent>
                  {devices.audio.map((device) => (
                    <SelectItem key={device.deviceId} value={device.deviceId}>
                      {device.label || 'Microfono'}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Camara</label>
              <Select value={selectedVideo} onValueChange={setSelectedVideo}>
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar camara" />
                </SelectTrigger>
                <SelectContent>
                  {devices.video.map((device) => (
                    <SelectItem key={device.deviceId} value={device.deviceId}>
                      {device.label || 'Camara'}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Toggle buttons */}
          <div className="flex justify-center gap-4">
            <Button
              variant={audioEnabled ? 'default' : 'destructive'}
              size="lg"
              onClick={() => setAudioEnabled(!audioEnabled)}
            >
              {audioEnabled ? (
                <Mic className="h-5 w-5" />
              ) : (
                <MicOff className="h-5 w-5" />
              )}
            </Button>
            <Button
              variant={videoEnabled ? 'default' : 'destructive'}
              size="lg"
              onClick={() => setVideoEnabled(!videoEnabled)}
            >
              {videoEnabled ? (
                <Camera className="h-5 w-5" />
              ) : (
                <CameraOff className="h-5 w-5" />
              )}
            </Button>
          </div>

          {/* Bot status */}
          {renderBotStatus()}

          {/* Action buttons */}
          <div className="flex gap-3">
            <Button onClick={handleJoin} className="flex-1">
              Unirse a la Sala
            </Button>
            {botState === 'idle' && (
              <Button
                variant="outline"
                onClick={handleStartBot}
              >
                <Bot className="mr-2 h-4 w-4" />
                Iniciar IA
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

'use client';

import { useEffect, useRef, useState } from 'react';
import { Camera, CameraOff, Mic, MicOff, Bot, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface PreJoinPreviewProps {
  onJoin: (settings: { audioEnabled: boolean; videoEnabled: boolean }) => void;
  onStartBot: () => Promise<void>;
}

export function PreJoinPreview({ onJoin, onStartBot }: PreJoinPreviewProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const animationIdRef = useRef<number | null>(null);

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
  const [startingBot, setStartingBot] = useState(false);
  const [botStarted, setBotStarted] = useState(false);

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

  const handleStartBot = async () => {
    setStartingBot(true);
    try {
      await onStartBot();
      setBotStarted(true);
    } catch (error) {
      console.error('Error starting bot:', error);
    } finally {
      setStartingBot(false);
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
    onJoin({ audioEnabled, videoEnabled });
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
          {botStarted && (
            <p className="text-center text-sm text-green-600">
              El entrevistador IA esta listo. Puedes unirte a la sala.
            </p>
          )}

          {/* Action buttons */}
          <div className="flex gap-3">
            <Button onClick={handleJoin} className="flex-1">
              Unirse a la Sala
            </Button>
            {!botStarted && (
              <Button
                variant="outline"
                onClick={handleStartBot}
                disabled={startingBot}
              >
                {startingBot && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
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

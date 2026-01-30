'use client';

import { useState } from 'react';
import { Loader2, Bot, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface WaitingRoomProps {
  onStartBot: () => Promise<void>;
  onJoin: () => Promise<void>;
  isJoining: boolean;
}

export function WaitingRoom({ onStartBot, onJoin, isJoining }: WaitingRoomProps) {
  const [startingBot, setStartingBot] = useState(false);
  const [botStarted, setBotStarted] = useState(false);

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

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-muted/30">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
            <Bot className="h-8 w-8 text-primary" />
          </div>
          <CardTitle>Sala de Entrevista</CardTitle>
          <CardDescription>
            Prepárate para tu entrevista con nuestro asistente de IA
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-sm text-muted-foreground space-y-2">
            <p>Antes de comenzar, asegúrate de:</p>
            <ul className="list-disc list-inside space-y-1">
              <li>Tener una conexión estable a internet</li>
              <li>Estar en un lugar tranquilo y bien iluminado</li>
              <li>Tener cámara y micrófono habilitados</li>
            </ul>
          </div>

          <div className="space-y-3">
            <Button
              className="w-full"
              onClick={onJoin}
              disabled={isJoining}
            >
              {isJoining && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              <Play className="mr-2 h-4 w-4" />
              Unirse a la Sala
            </Button>

            {!botStarted && (
              <Button
                variant="outline"
                className="w-full"
                onClick={handleStartBot}
                disabled={startingBot}
              >
                {startingBot && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                <Bot className="mr-2 h-4 w-4" />
                Iniciar Entrevistador IA
              </Button>
            )}

            {botStarted && (
              <p className="text-center text-sm text-green-600">
                El entrevistador IA está listo. ¡Únete a la sala!
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Loader2, MapPin, DollarSign, ArrowLeft, Send } from 'lucide-react';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Offer } from '@/types';
import { offersApi } from '@/lib/api/offers';
import { ROUTES } from '@/lib/constants';

interface OfferDetailProps {
  offer: Offer;
}

export function OfferDetail({ offer }: OfferDetailProps) {
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);
  const router = useRouter();

  const handleApply = async () => {
    setApplying(true);
    try {
      await offersApi.applyToOffer(offer.id);
      toast.success('Aplicación enviada exitosamente');
      setApplied(true);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Error al aplicar');
    } finally {
      setApplying(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Button variant="ghost" onClick={() => router.push(ROUTES.OFFERS)}>
        <ArrowLeft className="mr-2 h-4 w-4" />
        Volver a Ofertas
      </Button>

      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-2xl">{offer.title}</CardTitle>
              <CardDescription>
                Publicado el {new Date(offer.created_at).toLocaleDateString('es-ES')}
              </CardDescription>
            </div>
            {offer.is_active && <Badge variant="default">Activa</Badge>}
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex flex-wrap gap-4">
            {offer.location && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-5 w-5" />
                <span>{offer.location}</span>
              </div>
            )}
            {offer.salary_range && (
              <div className="flex items-center gap-2 text-muted-foreground">
                <DollarSign className="h-5 w-5" />
                <span>{offer.salary_range}</span>
              </div>
            )}
          </div>

          <Separator />

          <div>
            <h3 className="font-semibold mb-2">Descripción</h3>
            <p className="text-muted-foreground whitespace-pre-wrap">{offer.description}</p>
          </div>

          {offer.requirements && (
            <>
              <Separator />
              <div>
                <h3 className="font-semibold mb-2">Requisitos</h3>
                <p className="text-muted-foreground whitespace-pre-wrap">{offer.requirements}</p>
              </div>
            </>
          )}

          <Separator />

          <div className="flex gap-4">
            <Button
              onClick={handleApply}
              disabled={applying || applied}
              className="flex-1"
            >
              {applying && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {applied ? (
                'Aplicación Enviada'
              ) : (
                <>
                  <Send className="mr-2 h-4 w-4" />
                  Aplicar a esta Oferta
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

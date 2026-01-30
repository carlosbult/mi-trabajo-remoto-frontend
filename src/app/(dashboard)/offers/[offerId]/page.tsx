'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Skeleton } from '@/components/ui/skeleton';
import { OfferDetail } from '@/components/offers/offer-detail';
import { offersApi } from '@/lib/api/offers';
import { Offer } from '@/types';
import { ROUTES } from '@/lib/constants';

export default function OfferDetailPage() {
  const params = useParams();
  const router = useRouter();
  const offerId = Number(params.offerId);

  const [offer, setOffer] = useState<Offer | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOffer = async () => {
      try {
        const offers = await offersApi.getOffers();
        const foundOffer = offers.find((o) => o.id === offerId);
        if (foundOffer) {
          setOffer(foundOffer);
        } else {
          toast.error('Oferta no encontrada');
          router.push(ROUTES.OFFERS);
        }
      } catch (error) {
        toast.error('Error al cargar la oferta');
        router.push(ROUTES.OFFERS);
      } finally {
        setLoading(false);
      }
    };
    fetchOffer();
  }, [offerId, router]);

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <Skeleton className="h-8 w-32" />
        <Skeleton className="h-96" />
      </div>
    );
  }

  if (!offer) return null;

  return <OfferDetail offer={offer} />;
}

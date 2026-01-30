'use client';

import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Offer } from '@/types';
import { MapPin, DollarSign, ArrowRight } from 'lucide-react';
import { ROUTES } from '@/lib/constants';

interface OfferCardProps {
  offer: Offer;
}

export function OfferCard({ offer }: OfferCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <CardTitle className="text-lg">{offer.title}</CardTitle>
          {offer.is_active && <Badge variant="default">Activa</Badge>}
        </div>
        <CardDescription className="line-clamp-2">{offer.description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-2">
        {offer.location && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>{offer.location}</span>
          </div>
        )}
        {offer.salary_range && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <DollarSign className="h-4 w-4" />
            <span>{offer.salary_range}</span>
          </div>
        )}
      </CardContent>
      <CardFooter>
        <Button variant="outline" className="w-full" asChild>
          <Link href={ROUTES.OFFER_DETAIL(offer.id)}>
            Ver Detalles
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

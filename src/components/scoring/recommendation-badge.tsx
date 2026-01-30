'use client';

import { Badge } from '@/components/ui/badge';
import { RecommendationType } from '@/types';
import { RECOMMENDATION_LABELS, RECOMMENDATION_COLORS } from '@/lib/constants';
import { ThumbsUp, ThumbsDown, HelpCircle, Star } from 'lucide-react';

interface RecommendationBadgeProps {
  recommendation: RecommendationType;
  size?: 'sm' | 'lg';
}

const iconMap = {
  strong_yes: Star,
  yes: ThumbsUp,
  maybe: HelpCircle,
  no: ThumbsDown,
};

export function RecommendationBadge({ recommendation, size = 'sm' }: RecommendationBadgeProps) {
  const Icon = iconMap[recommendation];
  const label = RECOMMENDATION_LABELS[recommendation];
  const color = RECOMMENDATION_COLORS[recommendation];

  if (size === 'lg') {
    return (
      <div className={`inline-flex items-center gap-3 px-6 py-3 rounded-full text-white ${color}`}>
        <Icon className="h-6 w-6" />
        <span className="text-lg font-semibold">{label}</span>
      </div>
    );
  }

  return (
    <Badge className={color}>
      <Icon className="h-3 w-3 mr-1" />
      {label}
    </Badge>
  );
}

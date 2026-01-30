'use client';

import { Badge } from '@/components/ui/badge';
import { ApplicationStatus } from '@/types';

interface ApplicationStatusBadgeProps {
  status: ApplicationStatus;
}

const statusConfig: Record<ApplicationStatus, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
  applied: { label: 'Aplicado', variant: 'secondary' },
  reviewing: { label: 'En Revisión', variant: 'default' },
  accepted: { label: 'Aceptado', variant: 'default' },
  rejected: { label: 'Rechazado', variant: 'destructive' },
};

export function ApplicationStatusBadge({ status }: ApplicationStatusBadgeProps) {
  const config = statusConfig[status] || { label: status, variant: 'outline' as const };

  return <Badge variant={config.variant}>{config.label}</Badge>;
}

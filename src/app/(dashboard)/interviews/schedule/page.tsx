import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ScheduleForm } from '@/components/interviews/schedule-form';
import { ROUTES } from '@/lib/constants';
import { ArrowLeft } from 'lucide-react';

export default function ScheduleInterviewPage() {
  return (
    <div className="max-w-lg mx-auto space-y-6">
      <Button variant="ghost" asChild>
        <Link href={ROUTES.INTERVIEWS}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Volver a Entrevistas
        </Link>
      </Button>

      <ScheduleForm />
    </div>
  );
}

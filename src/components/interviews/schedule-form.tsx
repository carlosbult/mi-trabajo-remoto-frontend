'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { Loader2, CalendarIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { interviewScheduleSchema, InterviewScheduleFormData } from '@/lib/validations/interview';
import { interviewsApi } from '@/lib/api/interviews';
import { ROUTES } from '@/lib/constants';

const timeSlots = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '14:00', '14:30', '15:00', '15:30',
  '16:00', '16:30', '17:00', '17:30',
];

export function ScheduleForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [selectedTime, setSelectedTime] = useState<string>('');
  const router = useRouter();

  const form = useForm<InterviewScheduleFormData>({
    resolver: zodResolver(interviewScheduleSchema),
    defaultValues: {
      scheduled_at: '',
    },
  });

  const handleDateSelect = (date: Date | undefined) => {
    setSelectedDate(date);
    updateScheduledAt(date, selectedTime);
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
    updateScheduledAt(selectedDate, time);
  };

  const updateScheduledAt = (date: Date | undefined, time: string) => {
    if (date && time) {
      const [hours, minutes] = time.split(':');
      const scheduledDate = new Date(date);
      scheduledDate.setHours(parseInt(hours), parseInt(minutes), 0, 0);
      form.setValue('scheduled_at', scheduledDate.toISOString());
    }
  };

  const onSubmit = async (data: InterviewScheduleFormData) => {
    setIsLoading(true);
    try {
      await interviewsApi.scheduleInterview(data);
      toast.success('Entrevista programada exitosamente');
      router.push(ROUTES.INTERVIEWS);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Error al programar la entrevista');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Programar Entrevista</CardTitle>
        <CardDescription>
          Selecciona la fecha y hora para tu entrevista con IA
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="scheduled_at"
              render={() => (
                <FormItem className="flex flex-col">
                  <FormLabel>Fecha</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant="outline"
                          className={cn(
                            'w-full pl-3 text-left font-normal',
                            !selectedDate && 'text-muted-foreground'
                          )}
                        >
                          {selectedDate ? (
                            format(selectedDate, 'PPP', { locale: es })
                          ) : (
                            <span>Selecciona una fecha</span>
                          )}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={handleDateSelect}
                        disabled={(date) =>
                          date < new Date() || date.getDay() === 0 || date.getDay() === 6
                        }
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="space-y-2">
              <FormLabel>Hora</FormLabel>
              <Select value={selectedTime} onValueChange={handleTimeSelect}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona una hora" />
                </SelectTrigger>
                <SelectContent>
                  {timeSlots.map((time) => (
                    <SelectItem key={time} value={time}>
                      {time}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button
              type="submit"
              className="w-full"
              disabled={isLoading || !selectedDate || !selectedTime}
            >
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Programar Entrevista
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

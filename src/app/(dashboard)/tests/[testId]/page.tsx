'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Loader2, ArrowLeft, ArrowRight, Send } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import { TestQuestion } from '@/components/tests/test-question';
import { testsApi } from '@/lib/api/tests';
import { PsychometricTest, TestResult } from '@/types';
import { ROUTES } from '@/lib/constants';

export default function TestDetailPage() {
  const params = useParams();
  const router = useRouter();
  const testId = Number(params.testId);

  const [test, setTest] = useState<PsychometricTest | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | number>>({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchTestAndCheckCompletion = async () => {
      try {
        // Fetch tests and results in parallel
        const [tests, results] = await Promise.all([
          testsApi.getTests(),
          testsApi.getResults()
        ]);

        const foundTest = tests.find((t) => t.id === testId);
        if (!foundTest) {
          toast.error('Test no encontrado');
          router.push(ROUTES.TESTS);
          return;
        }

        // Check if user already completed this test
        const alreadyCompleted = results.some(
          (r: TestResult) => r.test_name === foundTest.name
        );

        if (alreadyCompleted) {
          toast.error('Ya has completado este test. No puedes volver a realizarlo.');
          router.push(ROUTES.TEST_RESULTS);
          return;
        }

        setTest(foundTest);
      } catch (error) {
        toast.error('Error al cargar el test');
        router.push(ROUTES.TESTS);
      } finally {
        setLoading(false);
      }
    };
    fetchTestAndCheckCompletion();
  }, [testId, router]);

  const handleAnswerChange = (questionId: number, value: string | number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const handleNext = () => {
    if (test && currentQuestion < test.questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  };

  const handleSubmit = async () => {
    if (!test) return;

    const unanswered = test.questions.filter((q) => !answers[q.id]);
    if (unanswered.length > 0) {
      toast.error(`Faltan ${unanswered.length} preguntas por responder`);
      return;
    }

    setSubmitting(true);
    try {
      await testsApi.submitTest(testId, { answers });
      toast.success('Test enviado exitosamente');
      router.push(ROUTES.TEST_RESULTS);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Error al enviar el test');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-96" />
      </div>
    );
  }

  if (!test) return null;

  const progress = ((currentQuestion + 1) / test.questions.length) * 100;
  const currentQ = test.questions[currentQuestion];
  const isLastQuestion = currentQuestion === test.questions.length - 1;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <Button variant="ghost" onClick={() => router.push(ROUTES.TESTS)}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Volver a Tests
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{test.name}</CardTitle>
          <CardDescription>{test.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Pregunta {currentQuestion + 1} de {test.questions.length}</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </CardContent>
      </Card>

      {currentQ && (
        <TestQuestion
          question={currentQ}
          questionNumber={currentQuestion + 1}
          value={answers[currentQ.id] || ''}
          onChange={(value) => handleAnswerChange(currentQ.id, value)}
        />
      )}

      <div className="flex justify-between">
        <Button variant="outline" onClick={handlePrev} disabled={currentQuestion === 0}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Anterior
        </Button>

        {isLastQuestion ? (
          <Button onClick={handleSubmit} disabled={submitting}>
            {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            <Send className="mr-2 h-4 w-4" />
            Enviar Test
          </Button>
        ) : (
          <Button onClick={handleNext}>
            Siguiente
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}

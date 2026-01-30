'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { TestResults } from '@/components/tests/test-results';
import { testsApi } from '@/lib/api/tests';
import { TestResult } from '@/types';
import { ROUTES } from '@/lib/constants';
import { ArrowLeft } from 'lucide-react';

export default function TestResultsPage() {
  const [results, setResults] = useState<TestResult[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const data = await testsApi.getResults();
        setResults(data);
      } catch (error) {
        console.error('Error fetching results:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchResults();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-64" />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" asChild>
          <Link href={ROUTES.TESTS}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Volver
          </Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold">Mis Resultados</h1>
          <p className="text-muted-foreground">Resumen de tus tests completados</p>
        </div>
      </div>

      {results.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-4">Aún no has completado ningún test</p>
          <Button asChild>
            <Link href={ROUTES.TESTS}>Ver Tests Disponibles</Link>
          </Button>
        </div>
      ) : (
        <TestResults results={results} />
      )}
    </div>
  );
}

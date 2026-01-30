'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TestCard } from '@/components/tests/test-card';
import { TestResults } from '@/components/tests/test-results';
import { testsApi } from '@/lib/api/tests';
import { PsychometricTest, TestResult } from '@/types';
import { ROUTES } from '@/lib/constants';
import { FileText } from 'lucide-react';

export default function TestsPage() {
  const [tests, setTests] = useState<PsychometricTest[]>([]);
  const [results, setResults] = useState<TestResult[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [testsData, resultsData] = await Promise.all([
          testsApi.getTests(),
          testsApi.getResults(),
        ]);
        setTests(testsData);
        setResults(resultsData);
      } catch (error) {
        console.error('Error fetching tests:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const completedTestIds = results.map((r) => {
    const test = tests.find((t) => t.name === r.test_name);
    return test?.id;
  }).filter(Boolean);

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-48" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-48" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Tests Psicométricos</h1>
          <p className="text-muted-foreground">Completa los tests para avanzar en tu proceso</p>
        </div>
        {results.length > 0 && (
          <Button variant="outline" asChild>
            <Link href={ROUTES.TEST_RESULTS}>
              <FileText className="mr-2 h-4 w-4" />
              Ver Resultados
            </Link>
          </Button>
        )}
      </div>

      <Tabs defaultValue="available">
        <TabsList>
          <TabsTrigger value="available">Disponibles</TabsTrigger>
          <TabsTrigger value="completed">Completados ({results.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="available" className="mt-6">
          {tests.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No hay tests disponibles en este momento</p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {tests.map((test) => (
                <TestCard
                  key={test.id}
                  test={test}
                  completed={completedTestIds.includes(test.id)}
                />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="completed" className="mt-6">
          {results.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Aún no has completado ningún test</p>
            </div>
          ) : (
            <TestResults results={results} />
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

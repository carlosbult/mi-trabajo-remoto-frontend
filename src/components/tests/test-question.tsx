'use client';

import { useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Slider } from '@/components/ui/slider';
import { TestQuestion as TestQuestionType } from '@/types';

interface TestQuestionProps {
  question: TestQuestionType;
  questionNumber: number;
  value: string | number;
  onChange: (value: string | number) => void;
}

export function TestQuestion({ question, questionNumber, value, onChange }: TestQuestionProps) {
  // For scale questions, set default value if not already answered
  useEffect(() => {
    if (question.type === 'scale' && (value === '' || value === undefined)) {
      onChange(5);
    }
  }, [question.id, question.type, value, onChange]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">
          {questionNumber}. {question.text}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {question.type === 'multiple_choice' && question.options && (
          <RadioGroup
            value={value as string}
            onValueChange={onChange}
            className="space-y-3"
          >
            {question.options.map((option, index) => (
              <div key={index} className="flex items-center space-x-2">
                <RadioGroupItem value={option} id={`q${question.id}-${index}`} />
                <Label htmlFor={`q${question.id}-${index}`} className="cursor-pointer">
                  {option}
                </Label>
              </div>
            ))}
          </RadioGroup>
        )}

        {question.type === 'scale' && (
          <div className="space-y-4">
            <Slider
              value={[typeof value === 'number' ? value : 5]}
              onValueChange={(v) => onChange(v[0])}
              max={10}
              min={1}
              step={1}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>1 - Totalmente en desacuerdo</span>
              <span className="font-medium">{typeof value === 'number' ? value : 5}</span>
              <span>10 - Totalmente de acuerdo</span>
            </div>
          </div>
        )}

        {question.type === 'text' && (
          <Textarea
            value={value as string || ''}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Escribe tu respuesta..."
            rows={4}
          />
        )}
      </CardContent>
    </Card>
  );
}

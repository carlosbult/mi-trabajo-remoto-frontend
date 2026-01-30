'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { CVParsedResponse } from '@/types';
import { Briefcase, GraduationCap, Languages, Lightbulb } from 'lucide-react';

interface CVParsedViewProps {
  data: CVParsedResponse;
}

export function CVParsedView({ data }: CVParsedViewProps) {
  const { parsed_data, skills, experience_years } = data;

  return (
    <Card>
      <CardHeader>
        <CardTitle>CV Procesado</CardTitle>
        <CardDescription>
          Información extraída automáticamente de tu curriculum
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {parsed_data.summary && (
          <div>
            <h4 className="font-medium mb-2 flex items-center gap-2">
              <Lightbulb className="h-4 w-4" />
              Resumen
            </h4>
            <p className="text-sm text-muted-foreground">{parsed_data.summary}</p>
          </div>
        )}

        <Separator />

        <div>
          <h4 className="font-medium mb-3 flex items-center gap-2">
            <Briefcase className="h-4 w-4" />
            Experiencia ({experience_years} años)
          </h4>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, index) => (
              <Badge key={index} variant="secondary">
                {skill}
              </Badge>
            ))}
          </div>
        </div>

        {parsed_data.education && parsed_data.education.length > 0 && (
          <>
            <Separator />
            <div>
              <h4 className="font-medium mb-3 flex items-center gap-2">
                <GraduationCap className="h-4 w-4" />
                Educación
              </h4>
              <ul className="space-y-2">
                {parsed_data.education.map((edu, index) => (
                  <li key={index} className="text-sm text-muted-foreground">
                    {edu}
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}

        {parsed_data.languages && parsed_data.languages.length > 0 && (
          <>
            <Separator />
            <div>
              <h4 className="font-medium mb-3 flex items-center gap-2">
                <Languages className="h-4 w-4" />
                Idiomas
              </h4>
              <div className="flex flex-wrap gap-2">
                {parsed_data.languages.map((lang, index) => (
                  <Badge key={index} variant="outline">
                    {lang}
                  </Badge>
                ))}
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}

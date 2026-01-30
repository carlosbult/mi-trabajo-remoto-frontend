'use client';

import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { toast } from 'sonner';
import { Upload, FileText, Loader2, CheckCircle } from 'lucide-react';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { cvApi } from '@/lib/api/cv';

interface CVUploadProps {
  currentCvUrl?: string;
  onUploadSuccess?: () => void;
}

export function CVUpload({ currentCvUrl, onUploadSuccess }: CVUploadProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);

  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];
      if (!file) return;

      if (!file.name.endsWith('.pdf')) {
        toast.error('Solo se permiten archivos PDF');
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        toast.error('El archivo no debe superar los 5MB');
        return;
      }

      setIsUploading(true);
      setUploadProgress(0);

      const progressInterval = setInterval(() => {
        setUploadProgress((prev) => Math.min(prev + 10, 90));
      }, 200);

      try {
        const result = await cvApi.uploadCV(file);
        clearInterval(progressInterval);
        setUploadProgress(100);
        setUploadedFile(result.filename);
        toast.success('CV subido y procesado exitosamente');
        onUploadSuccess?.();
      } catch (error) {
        clearInterval(progressInterval);
        toast.error(error instanceof Error ? error.message : 'Error al subir el CV');
      } finally {
        setIsUploading(false);
        setTimeout(() => setUploadProgress(0), 1000);
      }
    },
    [onUploadSuccess]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
    },
    maxFiles: 1,
    disabled: isUploading,
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Curriculum Vitae</CardTitle>
        <CardDescription>
          Sube tu CV en formato PDF. Será procesado automáticamente por IA.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div
          {...getRootProps()}
          className={`
            border-2 border-dashed rounded-lg p-8 text-center cursor-pointer
            transition-colors
            ${isDragActive ? 'border-primary bg-primary/5' : 'border-muted-foreground/25'}
            ${isUploading ? 'pointer-events-none opacity-50' : 'hover:border-primary'}
          `}
        >
          <input {...getInputProps()} />

          {isUploading ? (
            <div className="space-y-4">
              <Loader2 className="h-12 w-12 mx-auto animate-spin text-primary" />
              <p className="text-sm text-muted-foreground">Subiendo y procesando CV...</p>
              <Progress value={uploadProgress} className="h-2 max-w-xs mx-auto" />
            </div>
          ) : uploadedFile || currentCvUrl ? (
            <div className="space-y-4">
              <CheckCircle className="h-12 w-12 mx-auto text-green-500" />
              <div>
                <p className="font-medium">CV Cargado</p>
                <p className="text-sm text-muted-foreground">
                  {uploadedFile || 'Archivo subido anteriormente'}
                </p>
              </div>
              <p className="text-xs text-muted-foreground">
                Arrastra un nuevo archivo o haz clic para reemplazar
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {isDragActive ? (
                <Upload className="h-12 w-12 mx-auto text-primary" />
              ) : (
                <FileText className="h-12 w-12 mx-auto text-muted-foreground" />
              )}
              <div>
                <p className="font-medium">
                  {isDragActive ? 'Suelta el archivo aquí' : 'Arrastra tu CV aquí'}
                </p>
                <p className="text-sm text-muted-foreground">
                  o haz clic para seleccionar (PDF, máx 5MB)
                </p>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

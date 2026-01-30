import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ROUTES } from '@/lib/constants';
import { CheckCircle, Video, ClipboardList, Award, ArrowRight, Users, Briefcase, Zap } from 'lucide-react';

export default function HomePage() {
  const features = [
    {
      icon: ClipboardList,
      title: 'Tests Psicométricos',
      description: 'Evalúa tus habilidades con tests diseñados por expertos en RRHH.',
    },
    {
      icon: Video,
      title: 'Entrevistas con IA',
      description: 'Realiza entrevistas con nuestro asistente de inteligencia artificial.',
    },
    {
      icon: Award,
      title: 'Score Personalizado',
      description: 'Obtén una puntuación detallada y recomendaciones para mejorar.',
    },
  ];

  const steps = [
    { step: 1, title: 'Regístrate', description: 'Crea tu cuenta y completa tu perfil' },
    { step: 2, title: 'Sube tu CV', description: 'Nuestro sistema lo analiza automáticamente' },
    { step: 3, title: 'Completa los Tests', description: 'Evalúa tus competencias profesionales' },
    { step: 4, title: 'Entrevista con IA', description: 'Demuestra tus habilidades en vivo' },
    { step: 5, title: 'Obtén tu Score', description: 'Recibe tu evaluación y certificación' },
  ];

  const stats = [
    { value: '500+', label: 'Candidatos Evaluados' },
    { value: '50+', label: 'Empresas Asociadas' },
    { value: '95%', label: 'Tasa de Satisfacción' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold text-primary">
            MiTrabajoRemoto
          </Link>
          <div className="flex items-center gap-4">
            <Button variant="ghost" asChild>
              <Link href={ROUTES.LOGIN}>Iniciar Sesión</Link>
            </Button>
            <Button asChild>
              <Link href={ROUTES.REGISTER}>Registrarse</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Tu Puerta al{' '}
            <span className="text-primary">Trabajo Remoto</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Certifica tus habilidades, realiza entrevistas con IA y conecta con
            las mejores oportunidades de trabajo remoto en Latinoamérica.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href={ROUTES.REGISTER}>
                Comenzar Ahora
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href={ROUTES.LOGIN}>Ya tengo cuenta</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-4xl font-bold text-primary">{stat.value}</p>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-3xl font-bold text-center mb-12">
            Todo lo que Necesitas para Destacar
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature) => (
              <Card key={feature.title} className="text-center">
                <CardContent className="pt-8">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20 px-4 bg-muted/50">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-12">
            Cómo Funciona
          </h2>
          <div className="space-y-6">
            {steps.map((item, index) => (
              <div key={item.step} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold shrink-0">
                  {item.step}
                </div>
                <div className="flex-1 pb-6 border-b last:border-0">
                  <h3 className="font-semibold text-lg">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">
                Por qué Elegir MiTrabajoRemoto
              </h2>
              <ul className="space-y-4">
                {[
                  'Proceso 100% remoto y flexible',
                  'Evaluación objetiva con IA',
                  'Acceso a ofertas exclusivas',
                  'Certificación reconocida por empresas',
                  'Soporte personalizado',
                ].map((benefit) => (
                  <li key={benefit} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Card className="p-6 text-center">
                <Users className="h-10 w-10 mx-auto mb-2 text-primary" />
                <p className="font-medium">Para Candidatos</p>
              </Card>
              <Card className="p-6 text-center">
                <Briefcase className="h-10 w-10 mx-auto mb-2 text-primary" />
                <p className="font-medium">Para Empresas</p>
              </Card>
              <Card className="p-6 text-center col-span-2">
                <Zap className="h-10 w-10 mx-auto mb-2 text-primary" />
                <p className="font-medium">Rápido y Eficiente</p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold mb-4">
            ¿Listo para Comenzar tu Camino?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Únete a cientos de profesionales que ya están trabajando remotamente
            con las mejores empresas.
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link href={ROUTES.REGISTER}>
              Crear mi Cuenta Gratis
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t">
        <div className="container mx-auto text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} MiTrabajoRemoto. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}

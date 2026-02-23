import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import {
  HelpCircle,
  Book,
  MessageCircle,
  AlertTriangle,
  Wifi,
  Shield,
  Clock,
  CheckCircle2,
  FileText,
  Video,
  ExternalLink,
  Search
} from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

export default function Help() {
  const commonIssues = [
    {
      icon: Wifi,
      title: 'Conexión bloqueada por red/firewall/proxy/VPN',
      description: 'No se puede conectar a BrowserStack',
      solution: 'Desactiva la VPN o configura excepciones para BrowserStack en tu firewall'
    },
    {
      icon: Clock,
      title: 'Timeout durante la ejecución',
      description: 'El test se detiene por timeout',
      solution: 'Aumenta el timeout en Configuración > Avanzado o simplifica los pasos del test'
    },
    {
      icon: Shield,
      title: 'Credenciales inválidas',
      description: 'Error de autenticación con BrowserStack o ALM',
      solution: 'Verifica tus credenciales en Configuración > Integraciones'
    }
  ];

  const faqs = [
    {
      question: '¿Cómo creo mi primer test?',
      answer: 'Ve a Tests > Crear Test y sigue el asistente guiado. Ingresa los pasos en lenguaje natural y la IA generará el test ejecutable automáticamente.'
    },
    {
      question: '¿Dónde se guardan mis credenciales?',
      answer: 'Las credenciales se guardan encriptadas localmente en tu computadora. Nunca se envían a servidores externos excepto cuando te conectas a BrowserStack o ALM.'
    },
    {
      question: '¿Puedo ejecutar tests en paralelo?',
      answer: 'Sí, si tu cuenta de BrowserStack lo permite. Ve a Configuración para configurar la cantidad de ejecuciones paralelas.'
    },
    {
      question: '¿Cómo publico resultados a ALM?',
      answer: 'Después de ejecutar un test, ve a la pantalla de Resultados y presiona "Publicar a ALM". Asegúrate de haber configurado ALM en Configuración > Integraciones.'
    },
    {
      question: '¿Qué hago si un test falla?',
      answer: 'Ve a la pantalla de Resultados y presiona "Analizar con IA" para obtener sugerencias automáticas. También puedes revisar los logs y screenshots para entender qué salió mal.'
    },
    {
      question: '¿Puedo editar tests generados?',
      answer: 'Sí, en la lista de Tests puedes presionar el botón Editar. Se abrirá el asistente con los datos del test para que puedas modificarlos.'
    }
  ];

  const guides = [
    {
      title: 'Primeros pasos',
      description: 'Aprende lo básico de QA Crafter Desktop',
      duration: '5 min',
      type: 'guide'
    },
    {
      title: 'Crear tests avanzados',
      description: 'Técnicas para tests complejos',
      duration: '10 min',
      type: 'guide'
    },
    {
      title: 'Integración con BrowserStack',
      description: 'Configura y optimiza BrowserStack',
      duration: '8 min',
      type: 'video'
    },
    {
      title: 'Publicar a ALM',
      description: 'Sincroniza resultados con ALM',
      duration: '6 min',
      type: 'guide'
    }
  ];

  return (
    <div className="p-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Centro de ayuda</h1>
          <p className="text-slate-600">
            Encuentra respuestas, guías y soluciones a problemas comunes
          </p>
        </div>

        {/* Search */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <Input
                placeholder="Buscar en la ayuda..."
                className="pl-10 text-lg h-12"
              />
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="common" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="common">Problemas comunes</TabsTrigger>
            <TabsTrigger value="faq">FAQ</TabsTrigger>
            <TabsTrigger value="guides">Guías</TabsTrigger>
          </TabsList>

          {/* Common Issues */}
          <TabsContent value="common" className="space-y-4">
            <div className="grid gap-4">
              {commonIssues.map((issue, index) => {
                const Icon = issue.icon;
                return (
                  <Card key={index}>
                    <CardHeader>
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Icon className="w-6 h-6 text-yellow-600" />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-lg">{issue.title}</CardTitle>
                          <CardDescription className="mt-1">
                            {issue.description}
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <div className="flex gap-3">
                          <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="font-medium text-green-900 mb-1">Solución</p>
                            <p className="text-sm text-green-700">{issue.solution}</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Error Assistant Promo */}
            <Card className="bg-gradient-to-r from-primary to-accent text-primary-foreground border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  Asistente de diagnóstico con IA
                </CardTitle>
                <CardDescription className="opacity-90">
                  Obtén sugerencias inteligentes cuando un test falle
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm opacity-90 mb-4">
                  La IA analiza los errores y logs para sugerirte soluciones específicas. Disponible en la pantalla de Resultados después de cada ejecución.
                </p>
                <Button variant="secondary">
                  Más información
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* FAQ */}
          <TabsContent value="faq">
            <Card>
              <CardHeader>
                <CardTitle>Preguntas frecuentes</CardTitle>
                <CardDescription>
                  Respuestas a las dudas más comunes sobre QA Crafter Desktop
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  {faqs.map((faq, index) => (
                    <AccordionItem key={index} value={`item-${index}`}>
                      <AccordionTrigger className="text-left">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent>
                        <p className="text-slate-600">{faq.answer}</p>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Guides */}
          <TabsContent value="guides" className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {guides.map((guide, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        guide.type === 'video' ? 'bg-red-100' : 'bg-blue-100'
                      }`}>
                        {guide.type === 'video' ? (
                          <Video className={`w-5 h-5 ${
                            guide.type === 'video' ? 'text-red-600' : 'text-blue-600'
                          }`} />
                        ) : (
                          <FileText className="w-5 h-5 text-blue-600" />
                        )}
                      </div>
                      <Badge variant="secondary">{guide.duration}</Badge>
                    </div>
                    <CardTitle className="text-lg">{guide.title}</CardTitle>
                    <CardDescription>{guide.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="outline" className="w-full">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Ver {guide.type === 'video' ? 'video' : 'guía'}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Documentation */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Documentación completa</CardTitle>
                    <CardDescription>
                      Guía técnica detallada para usuarios avanzados
                    </CardDescription>
                  </div>
                  <Book className="w-8 h-8 text-slate-400" />
                </div>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Abrir documentación
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Contact Support */}
        <Card className="mt-8 border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageCircle className="w-5 h-5" />
              ¿No encontraste lo que buscabas?
            </CardTitle>
            <CardDescription>
              Contacta al equipo de soporte para obtener ayuda personalizada
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full">
              Contactar soporte
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
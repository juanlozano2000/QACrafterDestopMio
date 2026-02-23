import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Clock,
  Camera,
  FileText,
  Upload,
  Download,
  ChevronRight,
  AlertCircle,
  Play,
  Lightbulb
} from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';

export default function Results() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedStep, setSelectedStep] = useState<number | null>(null);

  const runInfo = {
    testName: 'Login Flow',
    status: 'passed',
    duration: '2m 34s',
    device: 'Google Pixel 6',
    os: 'Android 13.0',
    startTime: '14:23:01',
    endTime: '14:25:35',
    date: '18 Feb 2026'
  };

  const steps = [
    {
      id: 1,
      description: 'Abrir la aplicación',
      status: 'passed',
      duration: '2.1s',
      screenshot: true,
      timestamp: '14:23:01'
    },
    {
      id: 2,
      description: 'Tap en campo de usuario',
      status: 'passed',
      duration: '0.5s',
      screenshot: true,
      timestamp: '14:23:03'
    },
    {
      id: 3,
      description: 'Ingresar usuario',
      status: 'passed',
      duration: '1.2s',
      screenshot: true,
      timestamp: '14:23:04'
    },
    {
      id: 4,
      description: 'Tap en campo de contraseña',
      status: 'passed',
      duration: '0.4s',
      screenshot: true,
      timestamp: '14:23:05'
    },
    {
      id: 5,
      description: 'Ingresar contraseña',
      status: 'passed',
      duration: '1.1s',
      screenshot: true,
      timestamp: '14:23:06'
    },
    {
      id: 6,
      description: 'Tap en botón Iniciar sesión',
      status: 'passed',
      duration: '0.6s',
      screenshot: true,
      timestamp: '14:23:07'
    },
    {
      id: 7,
      description: 'Verificar pantalla principal',
      status: 'passed',
      duration: '1.8s',
      screenshot: true,
      timestamp: '14:23:09'
    }
  ];

  const logs = [
    { time: '14:23:01', level: 'INFO', message: 'Iniciando sesión de BrowserStack' },
    { time: '14:23:03', level: 'INFO', message: 'Dispositivo Pixel 6 asignado' },
    { time: '14:23:05', level: 'INFO', message: 'Instalando aplicación' },
    { time: '14:23:12', level: 'SUCCESS', message: 'Aplicación instalada correctamente' },
    { time: '14:23:14', level: 'INFO', message: 'Ejecutando paso 1: Abrir la aplicación' },
    { time: '14:23:16', level: 'SUCCESS', message: 'Paso 1 completado - 2.1s' },
    { time: '14:23:17', level: 'INFO', message: 'Ejecutando paso 2: Tap en campo de usuario' },
    { time: '14:23:17', level: 'SUCCESS', message: 'Paso 2 completado - 0.5s' },
    { time: '14:23:18', level: 'INFO', message: 'Ejecutando paso 3: Ingresar usuario' },
    { time: '14:23:19', level: 'SUCCESS', message: 'Paso 3 completado - 1.2s' }
  ];

  const getStepIcon = (status: string) => {
    switch (status) {
      case 'passed':
        return <CheckCircle2 className="w-4 h-4 text-green-600" />;
      case 'failed':
        return <XCircle className="w-4 h-4 text-red-600" />;
      default:
        return <Clock className="w-4 h-4 text-slate-400" />;
    }
  };

  const getLogColor = (level: string) => {
    switch (level) {
      case 'SUCCESS':
        return 'text-green-600';
      case 'ERROR':
        return 'text-red-600';
      case 'WARNING':
        return 'text-yellow-600';
      default:
        return 'text-slate-600';
    }
  };

  return (
    <div className="p-8">
      <div className="mb-6">
        <Button variant="ghost" onClick={() => navigate('/tests')}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Volver a tests
        </Button>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Main Area */}
        <div className="col-span-2 space-y-6">
          {/* Header */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-2xl font-bold">{runInfo.testName}</h1>
                    <Badge
                      variant={runInfo.status === 'passed' ? 'default' : 'destructive'}
                      className="text-sm"
                    >
                      {runInfo.status === 'passed' ? 'Passed' : 'Failed'}
                    </Badge>
                  </div>
                  <p className="text-sm text-slate-500">Test ID: {id}</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline">
                    <Download className="w-4 h-4 mr-2" />
                    Exportar
                  </Button>
                  <Button>
                    <Upload className="w-4 h-4 mr-2" />
                    Publicar a ALM
                  </Button>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Summary Stats */}
          <div className="grid grid-cols-4 gap-4">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-green-600">
                      {steps.filter((s) => s.status === 'passed').length}
                    </p>
                    <p className="text-sm text-slate-500">Passed</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                    <XCircle className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-red-600">
                      {steps.filter((s) => s.status === 'failed').length}
                    </p>
                    <p className="text-sm text-slate-500">Failed</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Clock className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{runInfo.duration}</p>
                    <p className="text-sm text-slate-500">Duration</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Camera className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">
                      {steps.filter((s) => s.screenshot).length}
                    </p>
                    <p className="text-sm text-slate-500">Screenshots</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tabs */}
          <Card>
            <Tabs defaultValue="timeline">
              <CardHeader>
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="timeline">Timeline</TabsTrigger>
                  <TabsTrigger value="logs">Logs</TabsTrigger>
                  <TabsTrigger value="evidence">Evidencias</TabsTrigger>
                </TabsList>
              </CardHeader>
              <CardContent>
                <TabsContent value="timeline" className="space-y-3">
                  {steps.map((step, index) => (
                    <div key={step.id}>
                      <button
                        onClick={() => setSelectedStep(step.id)}
                        className={`w-full text-left p-4 rounded-lg transition-all ${
                          selectedStep === step.id
                            ? 'bg-blue-50 border-2 border-blue-200'
                            : 'bg-slate-50 hover:bg-slate-100'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            {getStepIcon(step.status)}
                            <div>
                              <p className="font-medium">{step.description}</p>
                              <div className="flex items-center gap-2 mt-1">
                                <span className="text-xs text-slate-500">{step.timestamp}</span>
                                <span className="text-xs text-slate-400">•</span>
                                <span className="text-xs text-slate-500">{step.duration}</span>
                                {step.screenshot && (
                                  <>
                                    <span className="text-xs text-slate-400">•</span>
                                    <Camera className="w-3 h-3 text-slate-400" />
                                  </>
                                )}
                              </div>
                            </div>
                          </div>
                          <ChevronRight className={`w-5 h-5 text-slate-400 transition-transform ${
                            selectedStep === step.id ? 'rotate-90' : ''
                          }`} />
                        </div>
                      </button>

                      {selectedStep === step.id && (
                        <div className="ml-7 mt-3 p-4 bg-white border rounded-lg">
                          <div className="space-y-3">
                            <div>
                              <p className="text-sm font-medium mb-2">Screenshot</p>
                              <div className="bg-slate-900 rounded-lg p-8 aspect-[9/16] flex items-center justify-center">
                                <Camera className="w-12 h-12 text-slate-600" />
                              </div>
                            </div>
                            <div>
                              <p className="text-sm font-medium mb-1">Detalles</p>
                              <div className="text-sm text-slate-600 space-y-1">
                                <p>Estado: <Badge variant={step.status === 'passed' ? 'default' : 'destructive'}>{step.status}</Badge></p>
                                <p>Duración: {step.duration}</p>
                                <p>Timestamp: {step.timestamp}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {index < steps.length - 1 && (
                        <div className="ml-5 w-0.5 h-4 bg-slate-200"></div>
                      )}
                    </div>
                  ))}
                </TabsContent>

                <TabsContent value="logs">
                  <ScrollArea className="h-[500px]">
                    <div className="space-y-2 font-mono text-xs">
                      {logs.map((log, index) => (
                        <div key={index} className="flex gap-2">
                          <span className="text-slate-400">{log.time}</span>
                          <span className={`font-semibold ${
                            log.level === 'INFO' ? 'text-blue-600' :
                            log.level === 'SUCCESS' ? 'text-green-600' :
                            log.level === 'ERROR' ? 'text-red-600' :
                            'text-slate-600'
                          }`}>
                            [{log.level}]
                          </span>
                          <span className="text-slate-700">{log.message}</span>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </TabsContent>

                <TabsContent value="evidence">
                  <div className="grid grid-cols-3 gap-4">
                    {steps.filter(s => s.screenshot).map((step) => (
                      <div key={step.id} className="space-y-2">
                        <div className="bg-slate-900 rounded-lg p-4 aspect-[9/16] flex items-center justify-center">
                          <Camera className="w-8 h-8 text-slate-600" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">{step.description}</p>
                          <p className="text-xs text-slate-500">{step.timestamp}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
              </CardContent>
            </Tabs>
          </Card>
        </div>

        {/* Right Panel - Run Info */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Información de ejecución</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm text-slate-500">Fecha</p>
                <p className="font-medium">{runInfo.date}</p>
              </div>
              <Separator />
              <div>
                <p className="text-sm text-slate-500">Inicio</p>
                <p className="font-medium">{runInfo.startTime}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Fin</p>
                <p className="font-medium">{runInfo.endTime}</p>
              </div>
              <Separator />
              <div>
                <p className="text-sm text-slate-500">Dispositivo</p>
                <p className="font-medium">{runInfo.device}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500">Sistema operativo</p>
                <p className="font-medium">{runInfo.os}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Acciones</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Link to={`/tests/${id}/run`}>
                <Button variant="outline" className="w-full">
                  <Play className="w-4 h-4 mr-2" />
                  Ejecutar nuevamente
                </Button>
              </Link>
              <Button variant="outline" className="w-full">
                <Download className="w-4 h-4 mr-2" />
                Descargar evidencias
              </Button>
              <Button className="w-full">
                <Upload className="w-4 h-4 mr-2" />
                Publicar a ALM
              </Button>
            </CardContent>
          </Card>

          {runInfo.status === 'failed' && (
            <Card className="bg-red-50 border-red-200">
              <CardHeader>
                <CardTitle className="text-red-900 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5" />
                  Diagnóstico de error
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-red-800">
                  Se detectaron errores durante la ejecución
                </p>
                <Button variant="outline" className="w-full border-red-300">
                  <Lightbulb className="w-4 h-4 mr-2" />
                  Analizar con IA
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

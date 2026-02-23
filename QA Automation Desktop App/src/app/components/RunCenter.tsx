import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import {
  ArrowLeft,
  Play,
  Pause,
  Square,
  Camera,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Clock,
  Smartphone,
  Upload,
  Terminal,
  ChevronRight
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { ScrollArea } from './ui/scroll-area';
import { toast } from 'sonner';

export default function RunCenter() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [device, setDevice] = useState('Pixel 6');
  const [osVersion, setOsVersion] = useState('13.0');
  const [hasError, setHasError] = useState(false);

  const testSteps = [
    { id: 1, description: 'Abrir la aplicación', status: 'completed', duration: '2.1s' },
    { id: 2, description: 'Tap en campo de usuario', status: 'completed', duration: '0.5s' },
    { id: 3, description: 'Ingresar usuario', status: 'completed', duration: '1.2s' },
    { id: 4, description: 'Tap en campo de contraseña', status: 'running', duration: '-' },
    { id: 5, description: 'Ingresar contraseña', status: 'pending', duration: '-' },
    { id: 6, description: 'Tap en botón Iniciar sesión', status: 'pending', duration: '-' },
    { id: 7, description: 'Verificar pantalla principal', status: 'pending', duration: '-' }
  ];

  const logs = [
    { time: '14:23:01', type: 'info', message: 'Iniciando sesión de BrowserStack' },
    { time: '14:23:03', type: 'success', message: 'Dispositivo Pixel 6 asignado' },
    { time: '14:23:05', type: 'info', message: 'Instalando aplicación' },
    { time: '14:23:12', type: 'success', message: 'Aplicación instalada correctamente' },
    { time: '14:23:14', type: 'info', message: 'Ejecutando paso 1: Abrir la aplicación' },
    { time: '14:23:16', type: 'success', message: 'Paso 1 completado' },
    { time: '14:23:17', type: 'info', message: 'Ejecutando paso 2: Tap en campo de usuario' }
  ];

  const handleStart = () => {
    setIsRunning(true);
    toast.success('Ejecución iniciada en BrowserStack');
  };

  const handlePause = () => {
    setIsPaused(!isPaused);
    toast.info(isPaused ? 'Ejecución reanudada' : 'Ejecución pausada');
  };

  const handleStop = () => {
    setIsRunning(false);
    setIsPaused(false);
    toast.warning('Ejecución detenida');
  };

  const handleScreenshot = () => {
    toast.success('Screenshot capturado');
  };

  useEffect(() => {
    if (isRunning && !isPaused) {
      const timer = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(timer);
            setIsRunning(false);
            toast.success('Test completado exitosamente');
            return 100;
          }
          return prev + 2;
        });
      }, 200);
      return () => clearInterval(timer);
    }
  }, [isRunning, isPaused]);

  const getStepIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="w-4 h-4 text-green-600" />;
      case 'running':
        return <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />;
      case 'failed':
        return <XCircle className="w-4 h-4 text-red-600" />;
      default:
        return <Clock className="w-4 h-4 text-slate-300" />;
    }
  };

  const getLogColor = (type: string) => {
    switch (type) {
      case 'success':
        return 'text-green-600';
      case 'error':
        return 'text-red-600';
      case 'warning':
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
          {/* Test Header */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Login Flow - Nueva ejecución</CardTitle>
                  <p className="text-sm text-slate-500 mt-1">Test ID: {id}</p>
                </div>
                <Badge variant={isRunning ? 'default' : 'secondary'}>
                  {isRunning ? (isPaused ? 'Pausado' : 'En ejecución') : 'Listo'}
                </Badge>
              </div>
            </CardHeader>
          </Card>

          {/* Configuration */}
          {!isRunning && (
            <Card>
              <CardHeader>
                <CardTitle>Configuración de ejecución</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">
                      Dispositivo
                    </label>
                    <Select value={device} onValueChange={setDevice}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Pixel 6">Google Pixel 6</SelectItem>
                        <SelectItem value="Pixel 7">Google Pixel 7</SelectItem>
                        <SelectItem value="Galaxy S22">Samsung Galaxy S22</SelectItem>
                        <SelectItem value="Galaxy S23">Samsung Galaxy S23</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-1.5 block">
                      Versión de OS
                    </label>
                    <Select value={osVersion} onValueChange={setOsVersion}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="13.0">Android 13.0</SelectItem>
                        <SelectItem value="12.0">Android 12.0</SelectItem>
                        <SelectItem value="11.0">Android 11.0</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-1.5 block">
                    Región / Pool
                  </label>
                  <Select defaultValue="us-east">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="us-east">US East</SelectItem>
                      <SelectItem value="us-west">US West</SelectItem>
                      <SelectItem value="eu-central">EU Central</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button size="lg" className="w-full" onClick={handleStart}>
                  <Play className="w-4 h-4 mr-2" />
                  Iniciar en BrowserStack
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Device Preview */}
          {isRunning && (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Vista del dispositivo</CardTitle>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={handleScreenshot}>
                      <Camera className="w-4 h-4 mr-2" />
                      Screenshot
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handlePause}
                    >
                      {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                    </Button>
                    <Button variant="destructive" size="sm" onClick={handleStop}>
                      <Square className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="bg-slate-900 rounded-lg p-8 flex items-center justify-center aspect-[9/16] relative">
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-white text-xs">
                    <div className="flex items-center gap-2">
                      <Smartphone className="w-4 h-4" />
                      <span>{device}</span>
                    </div>
                    <span>Android {osVersion}</span>
                  </div>
                  <div className="text-center text-white">
                    <div className="w-16 h-16 border-4 border-white/20 border-t-white rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-sm opacity-70">Conectando con dispositivo...</p>
                  </div>
                </div>
                
                {/* Progress */}
                <div className="mt-4">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="font-medium">Progreso: {Math.round(progress)}%</span>
                    <span className="text-slate-500">Paso {currentStep + 1} de {testSteps.length}</span>
                  </div>
                  <Progress value={progress} />
                </div>
              </CardContent>
            </Card>
          )}

          {/* Test Steps */}
          <Card>
            <CardHeader>
              <CardTitle>Pasos del test</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {testSteps.map((step, index) => (
                  <div
                    key={step.id}
                    className={`flex items-center justify-between p-3 rounded-lg transition-all ${
                      step.status === 'running'
                        ? 'bg-primary/10 border-2 border-primary/30'
                        : step.status === 'completed'
                        ? 'bg-green-50'
                        : 'bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {getStepIcon(step.status)}
                      <div>
                        <p className="font-medium text-sm">{step.description}</p>
                        {step.status === 'completed' && (
                          <p className="text-xs text-slate-500">Duración: {step.duration}</p>
                        )}
                      </div>
                    </div>
                    {step.status === 'completed' && (
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Panel - Logs */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Terminal className="w-4 h-4" />
                Logs en vivo
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[600px]">
                <div className="space-y-2 font-mono text-xs">
                  {logs.map((log, index) => (
                    <div key={index} className="flex gap-2">
                      <span className="text-muted-foreground">{log.time}</span>
                      <ChevronRight className="w-3 h-3 mt-0.5 text-muted-foreground" />
                      <span className={getLogColor(log.type)}>{log.message}</span>
                    </div>
                  ))}
                  {isRunning && (
                    <div className="flex gap-2 animate-pulse">
                      <span className="text-muted-foreground">14:23:18</span>
                      <ChevronRight className="w-3 h-3 mt-0.5 text-muted-foreground" />
                      <span className="text-primary">Ejecutando...</span>
                    </div>
                  )}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Connection Status */}
          <Card>
            <CardHeader>
              <CardTitle>Estado de conexión</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">BrowserStack</span>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm text-green-600">Conectado</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Red corporativa</span>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-green-600">OK</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Actions after completion */}
          {!isRunning && progress === 100 && (
            <Card className="bg-green-50 border-green-200">
              <CardHeader>
                <CardTitle className="text-green-900 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5" />
                  Test completado
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Link to={`/tests/${id}/results`}>
                  <Button variant="outline" className="w-full">
                    Ver resultados
                  </Button>
                </Link>
                <Button variant="outline" className="w-full">
                  <Upload className="w-4 h-4 mr-2" />
                  Publicar a ALM
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
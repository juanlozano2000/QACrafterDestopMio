import { useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Smartphone,
  Lock,
  AlertCircle,
  Loader2
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { toast } from 'sonner';

export default function CreateTest() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [generating, setGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState(0);

  // Form state
  const [platform, setPlatform] = useState('Android');
  const [appType, setAppType] = useState('');
  const [testName, setTestName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [steps, setSteps] = useState('');

  const handleNext = () => {
    if (step < 5) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleGenerate = async () => {
    setGenerating(true);
    
    // Simulate generation process
    const stages = ['Interpretando pasos', 'Generando estructura', 'Validando'];
    for (let i = 0; i < stages.length; i++) {
      setGenerationStep(i);
      await new Promise(resolve => setTimeout(resolve, 1500));
    }
    
    setGenerating(false);
    toast.success('Test generado exitosamente');
  };

  const handleSave = () => {
    toast.success('Test guardado');
    navigate('/tests');
  };

  const isStepValid = () => {
    switch (step) {
      case 1:
        return platform;
      case 2:
        return appType;
      case 3:
        return testName;
      case 4:
        return true; // Credentials are optional
      case 5:
        return steps;
      default:
        return true;
    }
  };

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Button variant="ghost" onClick={() => navigate('/tests')} className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver a tests
          </Button>
          <h1 className="text-3xl font-bold mb-2">Crear Test</h1>
          <p className="text-slate-600">
            Asistente guiado con IA - Inspirado en QA Crafter
          </p>
        </div>

        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center flex-1">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold ${
                    i < step
                      ? 'bg-primary text-primary-foreground'
                      : i === step
                      ? 'bg-primary text-primary-foreground ring-4 ring-primary/20'
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {i < step ? <CheckCircle2 className="w-5 h-5" /> : i}
                </div>
                {i < 5 && (
                  <div
                    className={`flex-1 h-1 mx-2 ${
                      i < step ? 'bg-primary' : 'bg-muted'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-sm">
            <span className={step === 1 ? 'text-primary font-medium' : 'text-muted-foreground'}>
              Tipo
            </span>
            <span className={step === 2 ? 'text-primary font-medium' : 'text-muted-foreground'}>
              App
            </span>
            <span className={step === 3 ? 'text-primary font-medium' : 'text-muted-foreground'}>
              Nombre
            </span>
            <span className={step === 4 ? 'text-primary font-medium' : 'text-muted-foreground'}>
              Datos
            </span>
            <span className={step === 5 ? 'text-primary font-medium' : 'text-muted-foreground'}>
              Generar
            </span>
          </div>
        </div>

        {/* Step Content */}
        <Card>
          <CardContent className="pt-6">
            {/* Step 1: Tipo */}
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl font-bold mb-2">Tipo de Test</h2>
                  <p className="text-slate-600">Selecciona la plataforma y ambiente</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label>Plataforma *</Label>
                    <RadioGroup value={platform} onValueChange={setPlatform} className="mt-2">
                      <div className="grid grid-cols-3 gap-3">
                        {['Android', 'iOS', 'Web mobile'].map((p) => (
                          <label
                            key={p}
                            className={`flex items-center space-x-3 p-4 border rounded-lg cursor-pointer transition-all ${
                              platform === p
                                ? 'border-primary bg-primary/5 ring-2 ring-primary/20'
                                : 'border-border hover:border-primary/50'
                            }`}
                          >
                            <RadioGroupItem value={p} id={p} />
                            <div className="flex-1">
                              <Smartphone className="w-5 h-5 mb-1" />
                              <Label htmlFor={p} className="font-medium cursor-pointer">
                                {p}
                              </Label>
                            </div>
                          </label>
                        ))}
                      </div>
                    </RadioGroup>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 2: App */}
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl font-bold mb-2">Tipo de aplicación</h2>
                  <p className="text-slate-600">Selecciona el tipo de aplicación a testear</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label>Tipo de aplicación *</Label>
                    <RadioGroup value={appType} onValueChange={setAppType} className="mt-2">
                      <div className="grid grid-cols-2 gap-4">
                        {['Mayorista', 'Minorista'].map((type) => (
                          <label
                            key={type}
                            className={`flex items-center space-x-3 p-6 border rounded-lg cursor-pointer transition-all ${
                              appType === type
                                ? 'border-primary bg-primary/5 ring-2 ring-primary/20'
                                : 'border-border hover:border-primary/50'
                            }`}
                          >
                            <RadioGroupItem value={type} id={type} />
                            <div className="flex-1">
                              <Label htmlFor={type} className="font-medium cursor-pointer text-lg">
                                {type}
                              </Label>
                            </div>
                          </label>
                        ))}
                      </div>
                    </RadioGroup>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 3: Nombre */}
            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl font-bold mb-2">Nombre del test</h2>
                  <p className="text-slate-600">Describe qué quieres probar</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="test-name">Nombre del test *</Label>
                    <Input
                      id="test-name"
                      placeholder="Ej: Login con credenciales válidas"
                      value={testName}
                      onChange={(e) => setTestName(e.target.value)}
                      className="mt-1.5"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 4: Datos */}
            {step === 4 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl font-bold mb-2">Datos y Credenciales</h2>
                  <p className="text-slate-600">Configura los datos para el test</p>
                </div>

                <Card className="border-primary/20 bg-primary/5">
                  <CardContent className="pt-4">
                    <div className="flex gap-3">
                      <Lock className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-foreground mb-1">Seguridad de credenciales</p>
                        <p className="text-sm text-muted-foreground">
                          Las credenciales se guardan encriptadas localmente. Nunca pegues API keys o tokens sensibles aquí.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="username">Usuario de prueba</Label>
                    <Input
                      id="username"
                      placeholder="usuario@ejemplo.com"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="mt-1.5"
                    />
                  </div>

                  <div>
                    <Label htmlFor="password">Contraseña</Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="mt-1.5"
                    />
                  </div>

                  <Button variant="outline" className="w-full">
                    <Lock className="w-4 h-4 mr-2" />
                    Guardar credenciales de forma segura
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Step 5: Generar */}
            {step === 5 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6"
              >
                {!generating && generationStep === 0 ? (
                  <>
                    <div>
                      <h2 className="text-2xl font-bold mb-2">Pasos del test</h2>
                      <p className="text-slate-600">Describe los pasos a realizar de forma simple</p>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="steps">Pasos del test *</Label>
                        <Textarea
                          id="steps"
                          placeholder="Ingresa los pasos uno por línea. Ejemplo:&#10;1. Abrir la aplicación&#10;2. Tap en el campo de usuario&#10;3. Ingresar usuario&#10;4. Tap en el campo de contraseña&#10;5. Ingresar contraseña&#10;6. Tap en el botón Iniciar sesión&#10;7. Verificar que se muestra la pantalla principal"
                          value={steps}
                          onChange={(e) => setSteps(e.target.value)}
                          className="mt-1.5 font-mono text-sm"
                          rows={10}
                        />
                        <p className="text-sm text-slate-500 mt-1.5">
                          Separa los pasos con Enter. Usa lenguaje natural, la IA lo interpretará.
                        </p>
                      </div>
                    </div>

                    {steps && (
                      <div className="pt-4">
                        <div className="text-center py-6 border-t">
                          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Sparkles className="w-8 h-8 text-primary" />
                          </div>
                          <h3 className="text-xl font-bold mb-2">Listo para generar</h3>
                          <p className="text-slate-600 mb-6">
                            La IA analizará tus pasos y generará un test ejecutable
                          </p>
                          <Button size="lg" onClick={handleGenerate}>
                            <Sparkles className="w-4 h-4 mr-2" />
                            Generar test ejecutable
                          </Button>
                        </div>

                        {/* Summary */}
                        <Card className="bg-slate-50">
                          <CardHeader>
                            <CardTitle className="text-lg">Resumen</CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-slate-600">Plataforma:</span>
                              <Badge variant="outline">{platform}</Badge>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-600">Tipo de app:</span>
                              <span className="font-medium">{appType}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-600">Test:</span>
                              <span className="font-medium">{testName}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-600">Pasos:</span>
                              <span className="font-medium">{steps.split('\n').filter(s => s.trim()).length}</span>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    )}
                  </>
                ) : generating ? (
                  <div className="text-center py-12">
                    <Loader2 className="w-12 h-12 mx-auto mb-6 text-primary animate-spin" />
                    <h3 className="text-xl font-semibold mb-3">
                      {['Interpretando pasos', 'Generando estructura', 'Validando'][generationStep]}
                    </h3>
                    <Progress value={(generationStep + 1) * 33.33} className="w-64 mx-auto" />
                    <p className="text-sm text-slate-500 mt-4">
                      Esto puede tomar unos segundos...
                    </p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle2 className="w-8 h-8 text-green-600" />
                      </div>
                      <h2 className="text-2xl font-bold mb-2">¡Test generado exitosamente!</h2>
                      <p className="text-slate-600">El test está listo para ejecutarse</p>
                    </div>

                    <Card className="bg-slate-50">
                      <CardHeader>
                        <CardTitle className="text-lg">Resumen ejecutable</CardTitle>
                        <CardDescription>Given/When/Then</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-3 text-sm font-mono">
                        <div>
                          <span className="text-primary font-semibold">GIVEN</span> Usuario en pantalla de login
                        </div>
                        <div>
                          <span className="text-purple-600 font-semibold">WHEN</span> Ingresa credenciales válidas y presiona login
                        </div>
                        <div>
                          <span className="text-green-600 font-semibold">THEN</span> Se muestra la pantalla principal
                        </div>
                      </CardContent>
                    </Card>

                    <div className="flex gap-3">
                      <Button variant="outline" className="flex-1">
                        Ver detalles técnicos
                      </Button>
                      <Button className="flex-1" onClick={handleSave}>
                        <CheckCircle2 className="w-4 h-4 mr-2" />
                        Guardar test
                      </Button>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* Navigation */}
            {!generating && generationStep === 0 && step !== 5 && (
              <div className="flex gap-3 justify-between pt-6 border-t mt-8">
                <Button
                  variant="outline"
                  onClick={handleBack}
                  disabled={step === 1}
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Atrás
                </Button>
                {step < 5 && (
                  <Button onClick={handleNext} disabled={!isStepValid()}>
                    Continuar
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                )}
              </div>
            )}
            {!generating && generationStep === 0 && step === 5 && !steps && (
              <div className="flex gap-3 justify-between pt-6 border-t mt-8">
                <Button
                  variant="outline"
                  onClick={handleBack}
                  disabled={step === 1}
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Atrás
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
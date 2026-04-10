import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { FileText, FolderOpen, User, CheckCircle2, Sparkles, Lock, ChevronsUpDown } from 'lucide-react';
import { Switch } from './ui/switch';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from './ui/command';

interface OnboardingProps {
  onComplete: () => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const ALL_TRIBES = 'Todas las tribus';
  const WORKSPACE_ROLE = 'qa';
  const [step, setStep] = useState(0);
  const [legajo, setLegajo] = useState('');
  const [nombre, setNombre] = useState('');
  const [password, setPassword] = useState('');
  const [rol, setRol] = useState('qa');
  const [tribu, setTribu] = useState('');
  const [tribuOpen, setTribuOpen] = useState(false);
  const [workspace, setWorkspace] = useState('');
  const [workspaceHelper, setWorkspaceHelper] = useState('');
  const [createStructure, setCreateStructure] = useState(true);

  const tribus = [
    'Medios de pago',
    'Onboarding',
    'Core Banking',
    'Canales digitales',
    'Experiencia de usuario',
  ];

  const handleWorkspaceBrowse = async () => {
    const getAbsolutePathFromElectronResult = (result: unknown): string | null => {
      if (typeof result === 'string') {
        return result;
      }

      if (Array.isArray(result) && typeof result[0] === 'string') {
        return result[0];
      }

      if (result && typeof result === 'object') {
        const maybeResult = result as {
          path?: string;
          folderPath?: string;
          filePath?: string;
          filePaths?: string[];
        };

        if (typeof maybeResult.path === 'string') {
          return maybeResult.path;
        }

        if (typeof maybeResult.folderPath === 'string') {
          return maybeResult.folderPath;
        }

        if (typeof maybeResult.filePath === 'string') {
          return maybeResult.filePath;
        }

        if (Array.isArray(maybeResult.filePaths) && typeof maybeResult.filePaths[0] === 'string') {
          return maybeResult.filePaths[0];
        }
      }

      return null;
    };

    // 1) Entorno desktop (Electron): intentar usar API expuesta en preload
    if ((window as any).electron?.selectFolder) {
      try {
        const result = await (window as any).electron.selectFolder();
        const folderPath = getAbsolutePathFromElectronResult(result);

        if (folderPath) {
          console.log('Carpeta seleccionada (Electron):', folderPath);
          setWorkspace(folderPath);
          setWorkspaceHelper('');
        }
        return;
      } catch {
        // usuario canceló o hubo un error
      }
    }

    // 2) Entorno web: se puede abrir selector, pero por seguridad no devuelve path absoluto.
    if ('showDirectoryPicker' in window) {
      try {
        await (window as any).showDirectoryPicker();
        setWorkspaceHelper('El navegador no permite obtener la ruta completa. Esta funcion se completa en la app Desktop (Electron).');
        return;
      } catch {
        // usuario canceló el diálogo
        return;
      }
    }

    setWorkspaceHelper('No se pudo abrir el selector de carpetas en este entorno.');
  };

  const handleNext = () => {
    if (step === 1 && rol !== WORKSPACE_ROLE) {
      setStep(3);
      return;
    }

    if (step < 3) {
      setStep(step + 1);
    }
  };

  const handleFinish = () => {
    // Save to localStorage
    localStorage.setItem('qa-desktop-user', JSON.stringify({
      legajo,
      nombre,
      password,
      rol,
      tribu,
      workspace,
      createStructure
    }));
    onComplete();
  };

  const isStepValid = () => {
    switch (step) {
      case 1:
        return legajo.length > 0 && password.length > 0 && tribu.length > 0;
      case 2:
        return rol !== WORKSPACE_ROLE || workspace.length > 0;
      default:
        return true;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl"
      >
        <div className="mb-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-2xl mb-4">
            <Sparkles className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">QA Crafter Desktop</h1>
          <p className="text-muted-foreground">Automatización Mobile sin código</p>
        </div>

        <div className="flex items-center justify-center mb-8">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold ${
                  i <= step
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground'
                }`}
              >
                {i < step ? <CheckCircle2 className="w-5 h-5" /> : i + 1}
              </div>
              {i < 3 && (
                <div
                  className={`w-16 h-1 mx-2 ${
                    i < step ? 'bg-primary' : 'bg-muted'
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        <Card>
          <CardContent className="pt-6">
            {step === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-8"
              >
                <User className="w-16 h-16 mx-auto mb-6 text-primary" />
                <h2 className="text-2xl font-bold mb-3">Bienvenido a QA Crafter Desktop</h2>
                <p className="text-slate-600 mb-8 max-w-md mx-auto">
                  Configura tu identidad y espacio de trabajo para comenzar a crear tests automatizados sin escribir código.
                </p>
                <div className="flex gap-3 justify-center">
                  <Button size="lg" onClick={handleNext}>
                    Iniciar
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl font-bold mb-2">Identidad</h2>
                  <p className="text-slate-600">Ingresa tu información personal</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="legajo">Legajo *</Label>
                    <Input
                      id="legajo"
                      placeholder="l########"
                      value={legajo}
                      onChange={(e) => setLegajo(e.target.value)}
                      className="mt-1.5"
                    />
                  </div>

                  <div>
                    <Label htmlFor="nombre">Nombre visible (opcional)</Label>
                    <Input
                      id="nombre"
                      placeholder="Juan Pérez"
                      value={nombre}
                      onChange={(e) => setNombre(e.target.value)}
                      className="mt-1.5"
                    />
                  </div>

                  <div>
                    <Label>Rol</Label>
                    <RadioGroup
                      value={rol}
                      onValueChange={(value) => {
                        setRol(value);
                        if (value === 'lead') {
                          setTribu(ALL_TRIBES);
                          setTribuOpen(false);
                        }
                        if (value !== 'lead' && tribu === ALL_TRIBES) {
                          setTribu('');
                        }
                      }}
                      className="mt-2 space-y-2"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="qa" id="qa" />
                        <Label htmlFor="qa" className="font-normal cursor-pointer">
                          QA
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="chapter" id="chapter" />
                        <Label htmlFor="chapter" className="font-normal cursor-pointer">
                          Chapter
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="lead" id="lead" />
                        <Label htmlFor="lead" className="font-normal cursor-pointer">
                          Lead
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {rol !== 'lead' && (
                    <div>
                      <Label>Tribu *</Label>
                      <Popover open={tribuOpen} onOpenChange={setTribuOpen}>
                        <PopoverTrigger asChild>
                          <Button
                            type="button"
                            variant="outline"
                            role="combobox"
                            aria-expanded={tribuOpen}
                            className="mt-1.5 w-full justify-between"
                          >
                            {tribu || 'Selecciona tu tribu'}
                            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="p-0">
                          <Command>
                            <CommandInput placeholder="Buscar tribu..." />
                            <CommandList>
                              <CommandEmpty>Sin resultados.</CommandEmpty>
                              <CommandGroup>
                                {tribus.map((t) => (
                                  <CommandItem
                                    key={t}
                                    value={t}
                                    onSelect={(currentValue) => {
                                      setTribu(currentValue);
                                      setTribuOpen(false);
                                    }}
                                  >
                                    {t}
                                  </CommandItem>
                                ))}
                              </CommandGroup>
                            </CommandList>
                          </Command>
                        </PopoverContent>
                      </Popover>
                    </div>
                  )}

                  {rol === 'lead' && (
                    <p className="text-sm text-slate-500">
                      Tribu asignada automaticamente: <span className="font-medium">{ALL_TRIBES}</span>
                    </p>
                  )}

                  <div>
                    <Label htmlFor="password">Contraseña *</Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="mt-1.5"
                    />
                  </div>
                </div>

                <div className="flex gap-3 justify-end pt-4">
                  <Button variant="outline" onClick={() => setStep(0)}>
                    Atrás
                  </Button>
                  <Button onClick={handleNext} disabled={!isStepValid()}>
                    Continuar
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 2 && rol === WORKSPACE_ROLE && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl font-bold mb-2">Workspace</h2>
                  <p className="text-slate-600">Configura tu espacio de trabajo local</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="workspace">Ruta de automatizaciones *</Label>
                    <div className="flex gap-2 mt-1.5">
                      <Input
                        id="workspace"
                        placeholder="C:\Automation_Squad_Tribu"
                        value={workspace}
                        onChange={(e) => setWorkspace(e.target.value)}
                      />
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={handleWorkspaceBrowse}
                      >
                        <FolderOpen className="w-4 h-4" />
                      </Button>
                    </div>
                    <p className="text-sm text-slate-500 mt-1.5">
                      Sugerencia: Usa la convención <code className="bg-slate-100 px-1.5 py-0.5 rounded">Automation_&lt;Squad&gt;_&lt;Tribu&gt;</code>
                    </p>
                    {workspaceHelper && (
                      <p className="text-sm text-amber-700 mt-1.5">{workspaceHelper}</p>
                    )}
                  </div>
                </div>

                <div className="flex gap-3 justify-end pt-4">
                  <Button variant="outline" onClick={() => setStep(1)}>
                    Atrás
                  </Button>
                  <Button onClick={handleNext} disabled={!isStepValid()}>
                    Continuar
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-8"
              >
                <div className="w-16 h-16 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold mb-3">¡Todo listo!</h2>
                <p className="text-slate-600 mb-6">Tu configuración ha sido guardada exitosamente.</p>

                <Card className="bg-slate-50 mb-6">
                  <CardContent className="pt-6 text-left">
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-slate-600">Legajo:</span>
                        <span className="font-semibold">{legajo}</span>
                      </div>
                      {nombre && (
                        <div className="flex justify-between">
                          <span className="text-slate-600">Nombre:</span>
                          <span className="font-semibold">{nombre}</span>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <span className="text-slate-600">Rol:</span>
                        <Badge variant={rol === 'lead' ? 'default' : 'secondary'}>
                          {rol === 'qa' ? 'QA' : rol === 'chapter' ? 'Chapter' : 'Lead'}
                        </Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Tribu:</span>
                        <span className="font-semibold">{tribu}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Workspace:</span>
                        <span className="font-mono text-sm">
                          {rol === WORKSPACE_ROLE ? workspace : 'No aplica para este rol'}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Button size="lg" onClick={handleFinish}>
                  Comenzar a usar QA Crafter Desktop
                </Button>
              </motion.div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
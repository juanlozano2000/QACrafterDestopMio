import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Switch } from './ui/switch';
import {
  CheckCircle2,
  AlertCircle,
  Key,
  FolderOpen,
  User,
  Shield,
  Cloud,
  Eye,
  EyeOff,
  RefreshCw,
  Smartphone,
  Apple
} from 'lucide-react';
import { Separator } from './ui/separator';
import { toast } from 'sonner';

export default function Configuration() {
  const [showBsKey, setShowBsKey] = useState(false);
  const [showAlmKey, setShowAlmKey] = useState(false);
  const [bsUsername, setBsUsername] = useState('');
  const [bsAccessKey, setBsAccessKey] = useState('');
  const [almUrl, setAlmUrl] = useState('');
  const [almToken, setAlmToken] = useState('');
  const [bsConfigAndroid, setBsConfigAndroid] = useState('');
  const [bsConfigIOS, setBsConfigIOS] = useState('');

  const handleTestConnection = (service: string) => {
    toast.success(`Conexión con ${service} exitosa`);
  };

  const handleSave = () => {
    toast.success('Configuración guardada');
  };

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Configuración</h1>
          <p className="text-slate-600">
            Gestiona integraciones, perfil y preferencias
          </p>
        </div>

        <Tabs defaultValue="integrations" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="integrations">Integraciones</TabsTrigger>
            <TabsTrigger value="profile">Perfil</TabsTrigger>
            <TabsTrigger value="workspace">Workspace</TabsTrigger>
            <TabsTrigger value="advanced">Avanzado</TabsTrigger>
          </TabsList>

          {/* Integrations */}
          <TabsContent value="integrations" className="space-y-6">
            {/* BrowserStack */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>BrowserStack</CardTitle>
                    <CardDescription>
                      Configura tu cuenta de BrowserStack para ejecutar tests
                    </CardDescription>
                  </div>
                  <Badge variant="default" className="gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    Conectado
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex gap-3">
                    <Shield className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div className="text-sm">
                      <p className="font-medium text-blue-900 mb-1">Credenciales seguras</p>
                      <p className="text-blue-700">
                        Las credenciales se guardan encriptadas localmente. Nunca se comparten con terceros.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="bs-username">Username</Label>
                    <Input
                      id="bs-username"
                      placeholder="your_username"
                      value={bsUsername}
                      onChange={(e) => setBsUsername(e.target.value)}
                      className="mt-1.5"
                    />
                  </div>

                  <div>
                    <Label htmlFor="bs-key">Access Key</Label>
                    <div className="relative mt-1.5">
                      <Input
                        id="bs-key"
                        type={showBsKey ? 'text' : 'password'}
                        placeholder="••••••••••••••••"
                        value={bsAccessKey}
                        onChange={(e) => setBsAccessKey(e.target.value)}
                        className="pr-10"
                      />
                      <button
                        onClick={() => setShowBsKey(!showBsKey)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                      >
                        {showBsKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    <p className="text-sm text-slate-500 mt-1.5">
                      Encuentra tu Access Key en tu{' '}
                      <a href="#" className="text-blue-600 hover:underline">
                        perfil de BrowserStack
                      </a>
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={() => handleTestConnection('BrowserStack')}
                    >
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Probar conexión
                    </Button>
                    <Button className="flex-1" onClick={handleSave}>
                      <Key className="w-4 h-4 mr-2" />
                      Guardar credenciales
                    </Button>
                  </div>
                </div>

                <Separator />

                {/* Configuración YML por plataforma */}
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-3">Configuración YML por plataforma</h4>
                    <p className="text-sm text-slate-600 mb-4">
                      Define archivos de configuración separados para Android e iOS
                    </p>
                  </div>

                  <Tabs defaultValue="android" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="android">
                        <Smartphone className="w-4 h-4 mr-2" />
                        Android
                      </TabsTrigger>
                      <TabsTrigger value="ios">
                        <Apple className="w-4 h-4 mr-2" />
                        iOS
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="android" className="space-y-3 mt-4">
                      <div>
                        <Label htmlFor="bs-config-android">Configuración Android (YML)</Label>
                        <textarea
                          id="bs-config-android"
                          className="w-full mt-1.5 min-h-[200px] p-3 border rounded-lg font-mono text-sm"
                          placeholder="platformName: Android
deviceName: Samsung Galaxy S23
platformVersion: 13.0
app: bs://your-app-hash
automationName: UiAutomator2"
                          value={bsConfigAndroid}
                          onChange={(e) => setBsConfigAndroid(e.target.value)}
                        />
                        <p className="text-xs text-slate-500 mt-1.5">
                          Define capabilities específicas para Android
                        </p>
                      </div>
                      <Button variant="outline" className="w-full" onClick={handleSave}>
                        Guardar configuración Android
                      </Button>
                    </TabsContent>

                    <TabsContent value="ios" className="space-y-3 mt-4">
                      <div>
                        <Label htmlFor="bs-config-ios">Configuración iOS (YML)</Label>
                        <textarea
                          id="bs-config-ios"
                          className="w-full mt-1.5 min-h-[200px] p-3 border rounded-lg font-mono text-sm"
                          placeholder="platformName: iOS
deviceName: iPhone 15 Pro
platformVersion: 17.0
app: bs://your-app-hash
automationName: XCUITest"
                          value={bsConfigIOS}
                          onChange={(e) => setBsConfigIOS(e.target.value)}
                        />
                        <p className="text-xs text-slate-500 mt-1.5">
                          Define capabilities específicas para iOS
                        </p>
                      </div>
                      <Button variant="outline" className="w-full" onClick={handleSave}>
                        Guardar configuración iOS
                      </Button>
                    </TabsContent>
                  </Tabs>
                </div>
              </CardContent>
            </Card>

            {/* ALM */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>ALM (Application Lifecycle Management)</CardTitle>
                    <CardDescription>
                      Configura la integración con tu sistema ALM
                    </CardDescription>
                  </div>
                  <Badge variant="secondary" className="gap-1">
                    <AlertCircle className="w-3 h-3" />
                    No configurado
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="alm-url">URL del servidor ALM</Label>
                    <Input
                      id="alm-url"
                      placeholder="https://alm.ejemplo.com"
                      value={almUrl}
                      onChange={(e) => setAlmUrl(e.target.value)}
                      className="mt-1.5"
                    />
                  </div>

                  <div>
                    <Label htmlFor="alm-token">Token de acceso</Label>
                    <div className="relative mt-1.5">
                      <Input
                        id="alm-token"
                        type={showAlmKey ? 'text' : 'password'}
                        placeholder="••••••••••••••••"
                        value={almToken}
                        onChange={(e) => setAlmToken(e.target.value)}
                        className="pr-10"
                      />
                      <button
                        onClick={() => setShowAlmKey(!showAlmKey)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                      >
                        {showAlmKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      className="flex-1"
                      onClick={() => handleTestConnection('ALM')}
                    >
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Probar conexión
                    </Button>
                    <Button className="flex-1" onClick={handleSave}>
                      <Key className="w-4 h-4 mr-2" />
                      Guardar credenciales
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Profile */}
          <TabsContent value="profile" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Información personal</CardTitle>
                <CardDescription>Tu identidad en QA Crafter Desktop</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="legajo">Legajo</Label>
                  <Input
                    id="legajo"
                    defaultValue="l12345678"
                    className="mt-1.5"
                    disabled
                  />
                  <p className="text-sm text-slate-500 mt-1.5">
                    El legajo no se puede modificar
                  </p>
                </div>

                <div>
                  <Label htmlFor="nombre">Nombre visible</Label>
                  <Input
                    id="nombre"
                    defaultValue="Juan Pérez"
                    className="mt-1.5"
                  />
                </div>

                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="juan.perez@ejemplo.com"
                    className="mt-1.5"
                  />
                </div>

                <div>
                  <Label>Rol</Label>
                  <div className="mt-2">
                    <Badge variant="default">QA Engineer</Badge>
                  </div>
                  <p className="text-sm text-slate-500 mt-1.5">
                    Contacta a un administrador para cambiar tu rol
                  </p>
                </div>

                <Button onClick={handleSave}>
                  Guardar cambios
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Workspace */}
          <TabsContent value="workspace" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Rutas y estructura</CardTitle>
                <CardDescription>Configura tu espacio de trabajo local</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="workspace-path">Ruta de automatizaciones</Label>
                  <div className="flex gap-2 mt-1.5">
                    <Input
                      id="workspace-path"
                      defaultValue="C:\Automation_Squad_Tribu"
                      readOnly
                    />
                    <Button variant="outline" size="icon">
                      <FolderOpen className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <Separator />

                <div className="space-y-3">
                  <h4 className="font-medium">Estructura de carpetas</h4>
                  <div className="bg-slate-50 border rounded-lg p-4 font-mono text-sm space-y-1">
                    <div>📁 Automation_Squad_Tribu/</div>
                    <div className="ml-4">📁 tests/</div>
                    <div className="ml-4">📁 results/</div>
                    <div className="ml-4">📁 evidence/</div>
                    <div className="ml-4">📁 config/</div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <Label htmlFor="auto-organize">Auto-organizar resultados</Label>
                    <p className="text-sm text-slate-500">
                      Organiza automáticamente los resultados por fecha
                    </p>
                  </div>
                  <Switch id="auto-organize" defaultChecked />
                </div>

                <Button onClick={handleSave}>
                  Guardar cambios
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Advanced */}
          <TabsContent value="advanced" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Configuración avanzada</CardTitle>
                <CardDescription>Opciones para usuarios expertos</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <Label htmlFor="debug-mode">Modo debug</Label>
                    <p className="text-sm text-slate-500">
                      Muestra logs detallados durante la ejecución
                    </p>
                  </div>
                  <Switch id="debug-mode" />
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <Label htmlFor="auto-screenshot">Screenshots automáticos</Label>
                    <p className="text-sm text-slate-500">
                      Captura screenshots en cada paso del test
                    </p>
                  </div>
                  <Switch id="auto-screenshot" defaultChecked />
                </div>

                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <Label htmlFor="retry-failed">Reintentar pasos fallidos</Label>
                    <p className="text-sm text-slate-500">
                      Reintenta automáticamente los pasos que fallen (1 vez)
                    </p>
                  </div>
                  <Switch id="retry-failed" defaultChecked />
                </div>

                <Separator />

                <div>
                  <Label htmlFor="timeout">Timeout por paso (segundos)</Label>
                  <Input
                    id="timeout"
                    type="number"
                    defaultValue="30"
                    className="mt-1.5"
                  />
                </div>

                <div>
                  <Label htmlFor="max-retries">Máximo de reintentos</Label>
                  <Input
                    id="max-retries"
                    type="number"
                    defaultValue="1"
                    className="mt-1.5"
                  />
                </div>

                <Button onClick={handleSave}>
                  Guardar cambios
                </Button>
              </CardContent>
            </Card>

            <Card className="border-red-200">
              <CardHeader>
                <CardTitle className="text-red-600">Zona de peligro</CardTitle>
                <CardDescription>Acciones irreversibles</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full">
                  Limpiar caché de evidencias
                </Button>
                <Button variant="outline" className="w-full text-red-600 border-red-200 hover:bg-red-50">
                  Restablecer configuración
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
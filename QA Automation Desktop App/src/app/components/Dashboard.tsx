import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Link } from 'react-router';
import {
  PlayCircle,
  FileText,
  Upload,
  AlertCircle,
  CheckCircle2,
  Clock,
  TrendingUp,
  Smartphone,
  TestTube,
  Sparkles
} from 'lucide-react';

export default function Dashboard() {
  const integrations = [
    { name: 'BrowserStack', status: 'ok', lastSync: '2 min ago' },
    { name: 'ALM', status: 'warning', lastSync: '1 hour ago' }
  ];

  const recentTests = [
    { id: 1, name: 'Login Flow', platform: 'Android', status: 'passed', lastRun: '10 min ago' },
    { id: 2, name: 'Checkout Process', platform: 'iOS', status: 'failed', lastRun: '1 hour ago' },
    { id: 3, name: 'Search Functionality', platform: 'Android', status: 'passed', lastRun: '2 hours ago' }
  ];

  const recentRuns = [
    { id: 1, test: 'Login Flow', device: 'Pixel 6', duration: '2m 34s', status: 'passed' },
    { id: 2, test: 'Checkout Process', device: 'iPhone 14', duration: '3m 12s', status: 'failed' },
    { id: 3, test: 'Navigation Menu', device: 'Galaxy S22', duration: '1m 45s', status: 'passed' }
  ];

  return (
    <div className="p-8 space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary to-accent rounded-xl p-8 text-primary-foreground">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Bienvenido a QA Crafter Desktop</h1>
            <p className="opacity-90 mb-6">
              Crea y ejecuta tests mobile sin escribir código
            </p>
            <div className="flex gap-3">
              <Link to="/tests/create">
                <Button size="lg" variant="secondary">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Crear nuevo test
                </Button>
              </Link>
              <Link to="/tests">
                <Button size="lg" variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
                  Ver todos los tests
                </Button>
              </Link>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
            <TestTube className="w-12 h-12 mb-2" />
            <p className="text-2xl font-bold">12</p>
            <p className="text-sm text-blue-100">Tests activos</p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Tests ejecutados hoy</p>
                <p className="text-2xl font-bold mt-1">24</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <PlayCircle className="w-6 h-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Tiempo promedio</p>
                <p className="text-2xl font-bold mt-1">2m 45s</p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Recent Tests */}
        <Card>
          <CardHeader>
            <CardTitle>Últimos tests</CardTitle>
            <CardDescription>Tests creados recientemente</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentTests.map((test) => (
                <div key={test.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      test.status === 'passed' ? 'bg-green-100' : 'bg-red-100'
                    }`}>
                      {test.status === 'passed' ? (
                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                      ) : (
                        <AlertCircle className="w-5 h-5 text-red-600" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium">{test.name}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <Badge variant="outline" className="text-xs">
                          {test.platform}
                        </Badge>
                        <span className="text-xs text-slate-500">{test.lastRun}</span>
                      </div>
                    </div>
                  </div>
                  <Link to={`/tests/${test.id}/run`}>
                    <Button size="sm" variant="ghost">
                      <PlayCircle className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Runs */}
        
      </div>

      {/* Integrations Status */}
      <Card>
        <CardHeader>
          <CardTitle>Estado de integraciones</CardTitle>
          <CardDescription>Conexión con servicios externos</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            {integrations.map((integration) => (
              <div
                key={integration.name}
                className="flex items-center justify-between p-4 border rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    integration.status === 'ok' ? 'bg-green-100' : 'bg-yellow-100'
                  }`}>
                    {integration.status === 'ok' ? (
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-yellow-600" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium">{integration.name}</p>
                    <p className="text-sm text-slate-500">
                      Última sincronización: {integration.lastSync}
                    </p>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  Configurar
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card className="bg-gradient-to-br from-slate-50 to-slate-100 border-slate-200">
        <CardHeader>
          <CardTitle>Acciones rápidas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 gap-3">
            <Link to="/tests/create" className="block">
              <Button variant="outline" className="w-full h-24 flex-col gap-2">
                <Sparkles className="w-6 h-6" />
                <span className="text-sm">Crear test</span>
              </Button>
            </Link>
            <Link to="/tests" className="block">
              <Button variant="outline" className="w-full h-24 flex-col gap-2">
                <PlayCircle className="w-6 h-6" />
                <span className="text-sm">Ejecutar test</span>
              </Button>
            </Link>
            <Button variant="outline" className="w-full h-24 flex-col gap-2">
              <Upload className="w-6 h-6" />
              <span className="text-sm">Publicar a ALM</span>
            </Button>
            <Link to="/help" className="block">
              <Button variant="outline" className="w-full h-24 flex-col gap-2">
                <AlertCircle className="w-6 h-6" />
                <span className="text-sm">Diagnóstico</span>
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
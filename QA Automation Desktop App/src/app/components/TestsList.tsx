import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Link } from 'react-router';
import {
  PlayCircle,
  Edit,
  Upload,
  FileText,
  Search,
  Filter,
  Plus,
  CheckCircle2,
  AlertCircle,
  Clock,
  FolderOpen,
  History,
  Download,
  XCircle
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';
import { toast } from 'sonner';

export default function TestsList() {
  const [searchQuery, setSearchQuery] = useState('');
  const [platformFilter, setPlatformFilter] = useState('all');
  const [isImportDialogOpen, setIsImportDialogOpen] = useState(false);
  const [importPath, setImportPath] = useState('');

  // Tests disponibles en repositorio (listos para ejecutar)
  const repositoryTests = [
    {
      id: 1,
      name: 'Login Flow',
      platform: 'Android',
      status: 'ready',
      tags: ['authentication', 'squad-alpha'],
      filePath: '/tests/login_flow.py'
    },
    {
      id: 2,
      name: 'Checkout Process',
      platform: 'iOS',
      status: 'ready',
      tags: ['payments', 'squad-beta'],
      filePath: '/tests/checkout_process.py'
    },
    {
      id: 3,
      name: 'Search Functionality',
      platform: 'Android',
      status: 'draft',
      tags: ['search', 'squad-alpha'],
      filePath: '/tests/search_functionality.py'
    },
    {
      id: 4,
      name: 'Profile Update',
      platform: 'iOS',
      status: 'ready',
      tags: ['profile', 'squad-gamma'],
      filePath: '/tests/profile_update.py'
    },
  ];

  // Historial de ejecuciones
  const executionHistory = [
    {
      id: 101,
      testName: 'Login Flow',
      platform: 'Android',
      status: 'passed',
      executedAt: '10 min ago',
      duration: '2m 34s',
      device: 'Pixel 6'
    },
    {
      id: 102,
      testName: 'Checkout Process',
      platform: 'iOS',
      status: 'failed',
      executedAt: '1 hour ago',
      duration: '3m 12s',
      device: 'iPhone 14'
    },
    {
      id: 103,
      testName: 'Login Flow',
      platform: 'Android',
      status: 'passed',
      executedAt: '2 hours ago',
      duration: '2m 28s',
      device: 'Galaxy S22'
    },
    {
      id: 104,
      testName: 'Profile Update',
      platform: 'iOS',
      status: 'passed',
      executedAt: '3 hours ago',
      duration: '1m 45s',
      device: 'iPhone 13'
    },
    {
      id: 105,
      testName: 'Checkout Process',
      platform: 'iOS',
      status: 'failed',
      executedAt: '4 hours ago',
      duration: '0m 42s',
      device: 'iPhone 14'
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'ready':
      case 'passed':
        return <CheckCircle2 className="w-4 h-4 text-green-600" />;
      case 'draft':
        return <Clock className="w-4 h-4 text-yellow-600" />;
      case 'error':
      case 'failed':
        return <AlertCircle className="w-4 h-4 text-red-600" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
      ready: 'default',
      draft: 'secondary',
      error: 'destructive',
      passed: 'default',
      failed: 'destructive'
    };
    const labels: Record<string, string> = {
      ready: 'Listo',
      draft: 'Draft',
      error: 'Error',
      passed: 'Exitoso',
      failed: 'Fallido'
    };
    return (
      <Badge variant={variants[status] || 'outline'}>
        {labels[status] || status}
      </Badge>
    );
  };

  const filteredTests = repositoryTests.filter((test) => {
    const matchesSearch = test.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      test.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesPlatform = platformFilter === 'all' || test.platform === platformFilter;
    return matchesSearch && matchesPlatform;
  });

  const filteredHistory = executionHistory.filter((execution) => {
    const matchesSearch = execution.testName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPlatform = platformFilter === 'all' || execution.platform === platformFilter;
    return matchesSearch && matchesPlatform;
  });

  const handleImport = () => {
    if (importPath.trim()) {
      toast.success(`Test importado desde ${importPath}`);
      setIsImportDialogOpen(false);
      setImportPath('');
    } else {
      toast.error('Por favor, ingresa una ruta válida');
    }
  };

  return (
    <div className="p-8">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Tests</CardTitle>
              <p className="text-sm text-slate-500 mt-1">
                Gestiona y ejecuta tus tests automatizados
              </p>
            </div>
            <div className="flex gap-2">
              <Dialog open={isImportDialogOpen} onOpenChange={setIsImportDialogOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline">
                    <FolderOpen className="w-4 h-4 mr-2" />
                    Importar test
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Importar test</DialogTitle>
                    <DialogDescription>
                      Ingresa la ruta del archivo de test Python que deseas importar desde tu repositorio
                    </DialogDescription>
                  </DialogHeader>
                  <div className="flex flex-col gap-4 py-4">
                    <div>
                      <Input
                        placeholder="/ruta/al/archivo/test_name.py"
                        value={importPath}
                        onChange={(e) => setImportPath(e.target.value)}
                      />
                      <p className="text-xs text-slate-500 mt-2">
                        Ejemplo: /home/qa/tests/login_test.py
                      </p>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsImportDialogOpen(false)}>
                      Cancelar
                    </Button>
                    <Button onClick={handleImport}>
                      <Download className="w-4 h-4 mr-2" />
                      Importar
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
              <Link to="/tests/create">
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Crear test
                </Button>
              </Link>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Filters */}
          <div className="flex gap-3 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                placeholder="Buscar por nombre o tags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={platformFilter} onValueChange={setPlatformFilter}>
              <SelectTrigger className="w-[180px]">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas las plataformas</SelectItem>
                <SelectItem value="Android">Android</SelectItem>
                <SelectItem value="iOS">iOS</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Tabs: Repositorio vs Historial */}
          <Tabs defaultValue="repository" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-4">
              <TabsTrigger value="repository">
                <FolderOpen className="w-4 h-4 mr-2" />
                Repositorio ({repositoryTests.length})
              </TabsTrigger>
              <TabsTrigger value="history">
                <History className="w-4 h-4 mr-2" />
                Historial ({executionHistory.length})
              </TabsTrigger>
            </TabsList>

            {/* Repositorio Tab */}
            <TabsContent value="repository">
              <div className="border rounded-lg">
                {filteredTests.length > 0 ? (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Nombre</TableHead>
                        <TableHead>Plataforma</TableHead>
                        <TableHead>Estado</TableHead>
                        <TableHead>Tags</TableHead>
                        <TableHead>Archivo</TableHead>
                        <TableHead className="text-right">Acciones</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredTests.map((test) => (
                        <TableRow key={test.id} className="hover:bg-slate-50">
                          <TableCell>
                            <div className="flex items-center gap-2">
                              {getStatusIcon(test.status)}
                              <span className="font-medium">{test.name}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{test.platform}</Badge>
                          </TableCell>
                          <TableCell>{getStatusBadge(test.status)}</TableCell>
                          <TableCell>
                            <div className="flex gap-1 flex-wrap">
                              {test.tags.map((tag) => (
                                <Badge key={tag} variant="secondary" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          </TableCell>
                          <TableCell>
                            <code className="text-xs text-slate-600">{test.filePath}</code>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-1">
                              <Button variant="ghost" size="sm" title="Editar">
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Link to={`/tests/${test.id}/run`}>
                                <Button variant="ghost" size="sm" title="Ejecutar">
                                  <PlayCircle className="w-4 h-4" />
                                </Button>
                              </Link>
                              <Button variant="ghost" size="sm" title="Publicar a ALM">
                                <Upload className="w-4 h-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                ) : (
                  <div className="text-center py-12">
                    <FileText className="w-12 h-12 mx-auto text-slate-300 mb-3" />
                    <p className="text-slate-600 mb-2">No se encontraron tests en el repositorio</p>
                    <p className="text-sm text-slate-500 mb-4">
                      Intenta con otros filtros, importa un test o crea uno nuevo
                    </p>
                    <div className="flex gap-2 justify-center">
                      <Button variant="outline" onClick={() => setIsImportDialogOpen(true)}>
                        <FolderOpen className="w-4 h-4 mr-2" />
                        Importar test
                      </Button>
                      <Link to="/tests/create">
                        <Button>
                          <Plus className="w-4 h-4 mr-2" />
                          Crear test
                        </Button>
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </TabsContent>

            {/* Historial Tab */}
            <TabsContent value="history">
              <div className="border rounded-lg">
                {filteredHistory.length > 0 ? (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Test</TableHead>
                        <TableHead>Plataforma</TableHead>
                        <TableHead>Estado</TableHead>
                        <TableHead>Dispositivo</TableHead>
                        <TableHead>Ejecutado</TableHead>
                        <TableHead>Duración</TableHead>
                        <TableHead className="text-right">Acciones</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredHistory.map((execution) => (
                        <TableRow key={execution.id} className="hover:bg-slate-50">
                          <TableCell>
                            <div className="flex items-center gap-2">
                              {getStatusIcon(execution.status)}
                              <span className="font-medium">{execution.testName}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{execution.platform}</Badge>
                          </TableCell>
                          <TableCell>{getStatusBadge(execution.status)}</TableCell>
                          <TableCell className="text-slate-600">{execution.device}</TableCell>
                          <TableCell className="text-slate-600">{execution.executedAt}</TableCell>
                          <TableCell className="text-slate-600">{execution.duration}</TableCell>
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-1">
                              <Link to={`/tests/${execution.id}/results`}>
                                <Button variant="ghost" size="sm" title="Ver resultados">
                                  <FileText className="w-4 h-4" />
                                </Button>
                              </Link>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                ) : (
                  <div className="text-center py-12">
                    <History className="w-12 h-12 mx-auto text-slate-300 mb-3" />
                    <p className="text-slate-600 mb-2">No hay historial de ejecuciones</p>
                    <p className="text-sm text-slate-500 mb-4">
                      Los tests ejecutados aparecerán aquí con sus resultados
                    </p>
                  </div>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}

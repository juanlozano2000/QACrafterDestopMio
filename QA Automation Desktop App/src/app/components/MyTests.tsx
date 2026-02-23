import { useState } from 'react';
import { Search, RefreshCw, ExternalLink, FileText, Calendar, CheckCircle2, XCircle, Clock, Filter, Code2, AlertCircle, Power, Pencil } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Separator } from './ui/separator';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

interface Test {
  id: string;
  testId: string;
  nombre: string;
  activo: boolean;
  validado: boolean; // Solo aplica si activo es true
  ultimaModificacion: string;
  docName: string;
  rutaArchivo: string;
  descripcion?: string;
  duracionEstimadaMinutos: number;
}

export default function MyTests() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('todos');
  const [refreshing, setRefreshing] = useState(false);
  const [editingTest, setEditingTest] = useState<Test | null>(null);
  const [tempActivo, setTempActivo] = useState(false);
  const [tempValidado, setTempValidado] = useState(false);
  const [tempDuracionEstimada, setTempDuracionEstimada] = useState(0);

  // Mock data - Replace with real data from localStorage or API
  const [tests, setTests] = useState<Test[]>([
    {
      id: '1',
      testId: 'TC-001',
      nombre: 'Test Login - Flujo Principal',
      activo: true,
      validado: true,
      ultimaModificacion: '2024-02-20T10:30:00',
      docName: 'evidencia_login_20240220.pdf',
      rutaArchivo: 'C:/qa-crafter/tests/test_login_principal.py',
      descripcion: 'Verifica el flujo de login con credenciales válidas',
      duracionEstimadaMinutos: 5,
    },
    {
      id: '2',
      testId: 'TC-002',
      nombre: 'Test Login - Credenciales Inválidas',
      activo: true,
      validado: false,
      ultimaModificacion: '2024-02-19T15:45:00',
      docName: 'evidencia_login_error_20240219.pdf',
      rutaArchivo: 'C:/qa-crafter/tests/test_login_invalido.py',
      descripcion: 'Valida mensajes de error con credenciales incorrectas',
      duracionEstimadaMinutos: 3,
    },
    {
      id: '3',
      testId: 'TC-003',
      nombre: 'Test Registro - Usuario Nuevo',
      activo: false,
      validado: false,
      ultimaModificacion: '2024-02-18T09:15:00',
      docName: 'evidencia_registro_20240218.pdf',
      rutaArchivo: 'C:/qa-crafter/tests/test_registro_usuario.py',
      descripcion: 'Crea un nuevo usuario en el sistema',
      duracionEstimadaMinutos: 10,
    },
    {
      id: '4',
      testId: 'TC-004',
      nombre: 'Test Carrito - Agregar Productos',
      activo: true,
      validado: true,
      ultimaModificacion: '2024-02-17T14:20:00',
      docName: 'evidencia_carrito_20240217.pdf',
      rutaArchivo: 'C:/qa-crafter/tests/test_carrito_agregar.py',
      descripcion: 'Añade múltiples productos al carrito de compras',
      duracionEstimadaMinutos: 7,
    },
    {
      id: '5',
      testId: 'TC-005',
      nombre: 'Test Checkout - Proceso Completo',
      activo: true,
      validado: true,
      ultimaModificacion: '2024-02-16T11:00:00',
      docName: 'evidencia_checkout_20240216.pdf',
      rutaArchivo: 'C:/qa-crafter/tests/test_checkout_completo.py',
      descripcion: 'Completa el proceso de compra end-to-end',
      duracionEstimadaMinutos: 15,
    },
  ]);

  const handleRefresh = () => {
    setRefreshing(true);
    // Simulate refresh
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  const handleOpenInVSCode = (rutaArchivo: string) => {
    // In a real Windows app, this would call: code [filepath]
    console.log(`Opening in VSCode: ${rutaArchivo}`);
    alert(`Abriendo en Visual Studio Code:\n${rutaArchivo}`);
  };

  const handleEditTest = (test: Test) => {
    setEditingTest(test);
    setTempActivo(test.activo);
    setTempValidado(test.validado);
    setTempDuracionEstimada(test.duracionEstimadaMinutos);
  };

  const handleSaveStatus = () => {
    if (editingTest) {
      setTests(
        tests.map((t) =>
          t.id === editingTest.id
            ? { ...t, activo: tempActivo, validado: tempValidado, duracionEstimadaMinutos: tempDuracionEstimada }
            : t
        )
      );
      setEditingTest(null);
    }
  };

  const filteredTests = tests.filter((test) => {
    const matchesSearch =
      test.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      test.testId.toLowerCase().includes(searchTerm.toLowerCase());
    
    let matchesFilter = true;
    if (filterStatus === 'activo') {
      matchesFilter = test.activo;
    } else if (filterStatus === 'inactivo') {
      matchesFilter = !test.activo;
    } else if (filterStatus === 'validado') {
      matchesFilter = test.activo && test.validado;
    } else if (filterStatus === 'pendiente-validar') {
      matchesFilter = test.activo && !test.validado;
    }
    
    return matchesSearch && matchesFilter;
  });

  const getStatusBadges = (test: Test) => {
    const badges = [];
    
    // Badge de estado activo/inactivo
    if (test.activo) {
      badges.push(
        <Badge key="activo" className="bg-blue-100 text-blue-800 hover:bg-blue-100">
          <Power className="w-3 h-3 mr-1" />
          Activo
        </Badge>
      );
      
      // Si está activo, mostrar badge de validación
      if (test.validado) {
        badges.push(
          <Badge key="validado" className="bg-green-100 text-green-800 hover:bg-green-100">
            <CheckCircle2 className="w-3 h-3 mr-1" />
            Validado
          </Badge>
        );
      } else {
        badges.push(
          <Badge key="pendiente" className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
            <AlertCircle className="w-3 h-3 mr-1" />
            Pendiente a validar
          </Badge>
        );
      }
    } else {
      badges.push(
        <Badge key="inactivo" className="bg-slate-200 text-slate-700 hover:bg-slate-200">
          <XCircle className="w-3 h-3 mr-1" />
          Inactivo
        </Badge>
      );
    }
    
    return badges;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const stats = {
    total: tests.length,
    activos: tests.filter((t) => t.activo).length,
    inactivos: tests.filter((t) => !t.activo).length,
    validados: tests.filter((t) => t.activo && t.validado).length,
    pendientesValidar: tests.filter((t) => t.activo && !t.validado).length,
  };

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 mb-2">Mis tests</h1>
          <p className="text-sm text-slate-600">
            Gestiona y visualiza todos tus tests automatizados
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Total</p>
                  <p className="text-2xl font-semibold text-slate-900">{stats.total}</p>
                </div>
                <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-slate-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Activos</p>
                  <p className="text-2xl font-semibold text-blue-600">{stats.activos}</p>
                </div>
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Power className="w-5 h-5 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Inactivos</p>
                  <p className="text-2xl font-semibold text-slate-600">{stats.inactivos}</p>
                </div>
                <div className="w-10 h-10 bg-slate-200 rounded-lg flex items-center justify-center">
                  <XCircle className="w-5 h-5 text-slate-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Validados</p>
                  <p className="text-2xl font-semibold text-green-600">{stats.validados}</p>
                </div>
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Pendientes a validar</p>
                  <p className="text-2xl font-semibold text-yellow-600">{stats.pendientesValidar}</p>
                </div>
                <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input
                  placeholder="Buscar por nombre o Test ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-full sm:w-48">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Estado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos los estados</SelectItem>
                  <SelectItem value="activo">Activo</SelectItem>
                  <SelectItem value="inactivo">Inactivo</SelectItem>
                  <SelectItem value="validado">Validado</SelectItem>
                  <SelectItem value="pendiente-validar">Pendiente a validar</SelectItem>
                </SelectContent>
              </Select>
              <Button
                variant="outline"
                size="default"
                onClick={handleRefresh}
                disabled={refreshing}
              >
                <RefreshCw className={`w-4 h-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
                Actualizar
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Tests List */}
        <div className="space-y-3">
          {filteredTests.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <p className="text-slate-500">No se encontraron tests</p>
                <p className="text-sm text-slate-400 mt-1">
                  Intenta ajustar los filtros de búsqueda
                </p>
              </CardContent>
            </Card>
          ) : (
            filteredTests.map((test) => (
              <Card key={test.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-5">
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                      <Code2 className="w-6 h-6 text-primary" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-slate-900">{test.nombre}</h3>
                            {getStatusBadges(test)}
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-7 w-7 ml-1"
                              onClick={() => handleEditTest(test)}
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </Button>
                          </div>
                          {test.descripcion && (
                            <p className="text-sm text-slate-600 mb-2">{test.descripcion}</p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm mb-3">
                        <div>
                          <p className="text-slate-500 text-xs mb-0.5">Test ID</p>
                          <p className="font-mono text-slate-900">{test.testId}</p>
                        </div>
                        <div>
                          <p className="text-slate-500 text-xs mb-0.5">Última modificación</p>
                          <div className="flex items-center gap-1 text-slate-700">
                            <Calendar className="w-3 h-3" />
                            <span>{formatDate(test.ultimaModificacion)}</span>
                          </div>
                        </div>
                        <div className="col-span-2">
                          <p className="text-slate-500 text-xs mb-0.5">Evidencia</p>
                          <div className="flex items-center gap-1 text-slate-700">
                            <FileText className="w-3 h-3" />
                            <span className="truncate">{test.docName}</span>
                          </div>
                        </div>
                      </div>

                      <Separator className="mb-3" />

                      {/* Actions */}
                      <div className="flex flex-wrap items-center gap-2">
                        <Button
                          variant="default"
                          size="sm"
                          onClick={() => handleOpenInVSCode(test.rutaArchivo)}
                        >
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Abrir en VSCode
                        </Button>
                        
                        <p className="text-xs text-slate-400 ml-auto truncate max-w-xs">
                          {test.rutaArchivo}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>

      {/* Edit Status Dialog */}
      <Dialog open={!!editingTest} onOpenChange={(open) => !open && setEditingTest(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Editar estado del test</DialogTitle>
            <DialogDescription>
              {editingTest && (
                <>
                  Modificar el estado de <strong>{editingTest.nombre}</strong> (ID: {editingTest.testId})
                </>
              )}
            </DialogDescription>
          </DialogHeader>
          
          <div className="py-4">
            <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
              <div className="space-y-0.5">
                <Label htmlFor="activo-switch" className="text-base font-medium">
                  Estado del test
                </Label>
                <p className="text-sm text-slate-500">
                  {tempActivo ? 'El test está activo y puede ejecutarse' : 'El test está inactivo'}
                </p>
              </div>
              <Switch
                id="activo-switch"
                checked={tempActivo}
                onCheckedChange={setTempActivo}
              />
            </div>
            
            {tempActivo && (
              <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg mt-4">
                <div className="space-y-0.5">
                  <Label htmlFor="validado-switch" className="text-base font-medium">
                    Validación del test
                  </Label>
                  <p className="text-sm text-slate-500">
                    {tempValidado ? 'El test ha sido validado' : 'El test aún no ha sido validado'}
                  </p>
                </div>
                <Switch
                  id="validado-switch"
                  checked={tempValidado}
                  onCheckedChange={setTempValidado}
                />
              </div>
            )}
            
            <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg mt-4">
              <div className="space-y-0.5">
                <Label htmlFor="duracion-estimada" className="text-base font-medium">
                  Duración estimada (minutos)
                </Label>
                <p className="text-sm text-slate-500">
                  Tiempo estimado para la ejecución del test
                </p>
              </div>
              <Input
                id="duracion-estimada"
                type="number"
                value={tempDuracionEstimada}
                onChange={(e) => setTempDuracionEstimada(Number(e.target.value))}
                className="w-24"
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setEditingTest(null)}
            >
              Cancelar
            </Button>
            <Button
              variant="default"
              size="sm"
              onClick={handleSaveStatus}
            >
              Guardar cambios
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
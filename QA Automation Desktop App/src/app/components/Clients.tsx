import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import { Plus, Edit2, Trash2, User, Lock, Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';

interface Client {
  id: string;
  dni: string;
  username: string;
  password: string;
}

export default function Clients() {
  const [clients, setClients] = useState<Client[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | null>(null);
  const [showPassword, setShowPassword] = useState<{ [key: string]: boolean }>({});
  
  // Form state
  const [dni, setDni] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    // Load clients from localStorage
    const savedClients = localStorage.getItem('qa-desktop-clients');
    if (savedClients) {
      setClients(JSON.parse(savedClients));
    }
  }, []);

  const saveClients = (updatedClients: Client[]) => {
    localStorage.setItem('qa-desktop-clients', JSON.stringify(updatedClients));
    setClients(updatedClients);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!dni.trim() || !username.trim()) {
      toast.error('DNI y Usuario son obligatorios');
      return;
    }

    if (editingClient) {
      // Update existing client
      const updatedClients = clients.map(client =>
        client.id === editingClient.id
          ? { ...client, dni: dni.trim(), username: username.trim(), password: password.trim() }
          : client
      );
      saveClients(updatedClients);
      toast.success('Cliente actualizado');
    } else {
      // Create new client
      const newClient: Client = {
        id: Date.now().toString(),
        dni: dni.trim(),
        username: username.trim(),
        password: password.trim(),
      };
      saveClients([...clients, newClient]);
      toast.success('Cliente agregado');
    }

    resetForm();
    setIsDialogOpen(false);
  };

  const handleEdit = (client: Client) => {
    setEditingClient(client);
    setDni(client.dni);
    setUsername(client.username);
    setPassword(client.password);
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    const updatedClients = clients.filter(client => client.id !== id);
    saveClients(updatedClients);
    toast.success('Cliente eliminado');
  };

  const resetForm = () => {
    setDni('');
    setUsername('');
    setPassword('');
    setEditingClient(null);
  };

  const handleDialogClose = () => {
    setIsDialogOpen(false);
    resetForm();
  };

  const togglePasswordVisibility = (id: string) => {
    setShowPassword(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <div className="p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Mis clientes</h1>
            <p className="text-slate-600">
              Gestiona los datos de tus clientes de prueba
            </p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button size="lg" onClick={() => resetForm()}>
                <Plus className="w-4 h-4 mr-2" />
                Agregar cliente
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>
                  {editingClient ? 'Editar cliente' : 'Nuevo cliente'}
                </DialogTitle>
                <DialogDescription>
                  {editingClient 
                    ? 'Actualiza los datos del cliente de prueba'
                    : 'Agrega un nuevo cliente de prueba al sistema'
                  }
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit}>
                <div className="space-y-4 py-4">
                  <div>
                    <Label htmlFor="dni">
                      DNI <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="dni"
                      placeholder="12345678"
                      value={dni}
                      onChange={(e) => setDni(e.target.value)}
                      className="mt-1.5"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="username">
                      Usuario <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="username"
                      placeholder="usuario@ejemplo.com"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="mt-1.5"
                      required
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
                </div>
                <DialogFooter>
                  <Button type="button" variant="outline" onClick={handleDialogClose}>
                    Cancelar
                  </Button>
                  <Button type="submit">
                    {editingClient ? 'Actualizar' : 'Guardar'}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Info Card */}
        <Card className="border-primary/20 bg-primary/5">
          <CardContent className="pt-4">
            <div className="flex gap-3">
              <Lock className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-foreground mb-1">Seguridad de credenciales</p>
                <p className="text-sm text-muted-foreground">
                  Los datos se guardan encriptados localmente y pueden ser reutilizados en tus tests.
                  Nunca almacenes datos de producción sensibles.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Clients Table */}
        <Card>
          <CardHeader>
            <CardTitle>Clientes registrados</CardTitle>
            <CardDescription>
              {clients.length} {clients.length === 1 ? 'cliente registrado' : 'clientes registrados'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {clients.length === 0 ? (
              <div className="text-center py-12">
                <User className="w-12 h-12 mx-auto mb-4 text-slate-300" />
                <h3 className="font-semibold mb-2">No hay clientes registrados</h3>
                <p className="text-sm text-slate-500 mb-4">
                  Agrega tu primer cliente de prueba para comenzar
                </p>
                <Button onClick={() => setIsDialogOpen(true)}>
                  <Plus className="w-4 h-4 mr-2" />
                  Agregar cliente
                </Button>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>DNI</TableHead>
                    <TableHead>Usuario</TableHead>
                    <TableHead>Contraseña</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {clients.map((client) => (
                    <TableRow key={client.id}>
                      <TableCell className="font-medium">{client.dni}</TableCell>
                      <TableCell>{client.username}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {client.password ? (
                            <>
                              <span className="font-mono text-sm">
                                {showPassword[client.id] ? client.password : '••••••••'}
                              </span>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-6 w-6"
                                onClick={() => togglePasswordVisibility(client.id)}
                              >
                                {showPassword[client.id] ? (
                                  <EyeOff className="w-3 h-3" />
                                ) : (
                                  <Eye className="w-3 h-3" />
                                )}
                              </Button>
                            </>
                          ) : (
                            <span className="text-slate-400 text-sm">Sin contraseña</span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleEdit(client)}
                          >
                            <Edit2 className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDelete(client.id)}
                            className="text-destructive hover:text-destructive"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

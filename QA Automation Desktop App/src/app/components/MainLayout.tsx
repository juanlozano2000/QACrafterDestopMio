import { Outlet, Link, useLocation, useNavigate } from 'react-router';
import { Home, FileText, Play, Settings, HelpCircle, Sparkles, Bell, User, Grid3x3, Layers, Users, Upload, LogOut, TestTube } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Avatar, AvatarFallback } from './ui/avatar';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { useEffect, useState } from 'react';

export default function MainLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);

  useEffect(() => {
    const userData = localStorage.getItem('qa-desktop-user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const navItems = [
    { path: '/', icon: Home, label: 'Dashboard' },
    { path: '/tests', icon: FileText, label: 'Test Sets' },
    { path: '/tests/create', icon: Sparkles, label: 'Crear Test' },
    { path: '/my-tests', icon: TestTube, label: 'Mis tests' },
    { path: '/clients', icon: Users, label: 'Mis clientes' },
    { path: '/pom', icon: Layers, label: 'Page Object Model' },
    { path: '/button-explorer', icon: Grid3x3, label: 'Explorador de botones' },
    { path: '/alm', icon: Upload, label: 'ALM' },
    { path: '/configuration', icon: Settings, label: 'Configuración' },
    { path: '/help', icon: HelpCircle, label: 'Ayuda' },
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const handleLogout = () => {
    // Eliminar datos de usuario y estado de onboarding
    localStorage.removeItem('qa-desktop-user');
    localStorage.removeItem('qa-desktop-onboarded');
    setUser(null);
    // Forzar recarga para que App lea de nuevo el estado
    window.location.href = '/onboarding';
  };

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col">
        <div className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-bold text-lg">QA Crafter Desktop</h1>
              <p className="text-xs text-slate-500">v1.0.0</p>
            </div>
          </div>
        </div>

        <Separator />

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <Link key={item.path} to={item.path}>
                <Button
                  variant={active ? 'secondary' : 'ghost'}
                  className="w-full justify-start"
                  size="sm"
                >
                  <Icon className="w-4 h-4 mr-2" />
                  {item.label}
                </Button>
              </Link>
            );
          })}
        </nav>

        <Separator />

        <div className="p-4">
          <div 
            onClick={() => setShowLogoutDialog(true)}
            className="flex items-center gap-3 p-3 rounded-lg bg-muted cursor-pointer hover:bg-muted/80 transition-colors"
          >
            <Avatar className="w-9 h-9">
              <AvatarFallback className="bg-primary text-primary-foreground">
                {user?.nombre ? user.nombre.charAt(0) : user?.legajo?.charAt(1) || 'U'}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">
                {user?.nombre || user?.legajo || 'Usuario'}
              </p>
              <p className="text-xs text-slate-500">{user?.rol === 'admin' ? 'Admin' : 'QA'}</p>
            </div>
          </div>
        </div>

        <div className="p-4">
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start"
            onClick={() => setShowLogoutDialog(true)}
          >
            <LogOut className="w-4 h-4 mr-2" />
            Cerrar sesión
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">
              {navItems.find((item) => isActive(item.path))?.label || 'QA Crafter Desktop'}
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </Button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>

      {/* Logout Dialog */}
      <Dialog open={showLogoutDialog} onOpenChange={setShowLogoutDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Cerrar sesión</DialogTitle>
            <DialogDescription>¿Estás seguro de que quieres cerrar sesión?</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowLogoutDialog(false)}
            >
              Cancelar
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={handleLogout}
            >
              Cerrar sesión
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { 
  Plus, 
  Search, 
  FileCode2, 
  Edit, 
  Trash2, 
  Eye,
  Layers,
  Calendar,
  Filter,
  MoreVertical,
  Copy,
  Download
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { ScrollArea } from './ui/scroll-area';

interface POMElement {
  name: string;
  locatorType: 'id' | 'xpath' | 'css' | 'class' | 'name';
  locatorValue: string;
  description?: string;
}

interface PageObjectModel {
  id: string;
  name: string;
  description: string;
  app: string;
  platform: 'Android' | 'iOS' | 'Web';
  elements: POMElement[];
  methods: string[];
  createdAt: string;
  updatedAt: string;
  createdBy: string;
}

const mockPOMs: PageObjectModel[] = [
  {
    id: 'pom-1',
    name: 'LoginPage',
    description: 'Página de inicio de sesión de la aplicación mobile',
    app: 'Mi Banco Mobile',
    platform: 'Android',
    elements: [
      { name: 'usernameInput', locatorType: 'id', locatorValue: 'com.mibanco:id/username', description: 'Campo de usuario' },
      { name: 'passwordInput', locatorType: 'id', locatorValue: 'com.mibanco:id/password', description: 'Campo de contraseña' },
      { name: 'loginButton', locatorType: 'id', locatorValue: 'com.mibanco:id/btn_login', description: 'Botón de login' },
      { name: 'forgotPasswordLink', locatorType: 'xpath', locatorValue: '//*[@text="¿Olvidaste tu contraseña?"]' },
    ],
    methods: ['login(username, password)', 'clickForgotPassword()', 'isDisplayed()'],
    createdAt: '2024-02-10',
    updatedAt: '2024-02-15',
    createdBy: 'Ana García',
  },
  {
    id: 'pom-2',
    name: 'HomePage',
    description: 'Pantalla principal después del login',
    app: 'Mi Banco Mobile',
    platform: 'Android',
    elements: [
      { name: 'balanceLabel', locatorType: 'id', locatorValue: 'com.mibanco:id/balance', description: 'Saldo disponible' },
      { name: 'transferButton', locatorType: 'id', locatorValue: 'com.mibanco:id/btn_transfer' },
      { name: 'paymentsButton', locatorType: 'id', locatorValue: 'com.mibanco:id/btn_payments' },
      { name: 'menuIcon', locatorType: 'class', locatorValue: 'android.widget.ImageButton' },
      { name: 'notificationBadge', locatorType: 'xpath', locatorValue: '//*[@resource-id="notification_badge"]' },
    ],
    methods: ['getBalance()', 'navigateToTransfers()', 'navigateToPayments()', 'openMenu()'],
    createdAt: '2024-02-11',
    updatedAt: '2024-02-16',
    createdBy: 'Carlos Ruiz',
  },
  {
    id: 'pom-3',
    name: 'TransferPage',
    description: 'Flujo de transferencia de fondos',
    app: 'Mi Banco Mobile',
    platform: 'Android',
    elements: [
      { name: 'destinationAccountInput', locatorType: 'id', locatorValue: 'com.mibanco:id/destination_account' },
      { name: 'amountInput', locatorType: 'id', locatorValue: 'com.mibanco:id/amount' },
      { name: 'conceptInput', locatorType: 'id', locatorValue: 'com.mibanco:id/concept' },
      { name: 'confirmButton', locatorType: 'id', locatorValue: 'com.mibanco:id/btn_confirm_transfer' },
      { name: 'cancelButton', locatorType: 'xpath', locatorValue: '//*[@text="Cancelar"]' },
    ],
    methods: ['fillTransferForm(account, amount, concept)', 'confirmTransfer()', 'cancelTransfer()'],
    createdAt: '2024-02-12',
    updatedAt: '2024-02-14',
    createdBy: 'Ana García',
  },
  {
    id: 'pom-4',
    name: 'ProfilePage',
    description: 'Perfil de usuario y configuración de cuenta',
    app: 'Mi Banco Mobile',
    platform: 'iOS',
    elements: [
      { name: 'nameLabel', locatorType: 'id', locatorValue: 'profile_name' },
      { name: 'emailLabel', locatorType: 'id', locatorValue: 'profile_email' },
      { name: 'editButton', locatorType: 'xpath', locatorValue: '//XCUIElementTypeButton[@name="Editar"]' },
      { name: 'logoutButton', locatorType: 'id', locatorValue: 'btn_logout' },
    ],
    methods: ['getUserName()', 'getUserEmail()', 'editProfile()', 'logout()'],
    createdAt: '2024-02-08',
    updatedAt: '2024-02-17',
    createdBy: 'María López',
  },
  {
    id: 'pom-5',
    name: 'CheckoutPage',
    description: 'Página de checkout para e-commerce',
    app: 'Shop Mobile',
    platform: 'Web',
    elements: [
      { name: 'cartSummary', locatorType: 'css', locatorValue: '.cart-summary' },
      { name: 'shippingAddressInput', locatorType: 'id', locatorValue: 'shipping-address' },
      { name: 'paymentMethodSelect', locatorType: 'css', locatorValue: 'select[name="payment-method"]' },
      { name: 'placeOrderButton', locatorType: 'css', locatorValue: 'button.place-order' },
      { name: 'promoCodeInput', locatorType: 'id', locatorValue: 'promo-code' },
    ],
    methods: ['fillShippingAddress(address)', 'selectPaymentMethod(method)', 'applyPromoCode(code)', 'placeOrder()'],
    createdAt: '2024-02-13',
    updatedAt: '2024-02-13',
    createdBy: 'Carlos Ruiz',
  },
];

export default function POMList() {
  const navigate = useNavigate();
  const [poms, setPOMs] = useState<PageObjectModel[]>(mockPOMs);
  const [searchQuery, setSearchQuery] = useState('');
  const [platformFilter, setPlatformFilter] = useState<string>('all');

  const filteredPOMs = poms.filter((pom) => {
    const matchesSearch = 
      pom.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pom.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pom.app.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesPlatform = platformFilter === 'all' || pom.platform === platformFilter;
    
    return matchesSearch && matchesPlatform;
  });

  const handleDelete = (id: string) => {
    if (confirm('¿Estás seguro de eliminar este Page Object Model?')) {
      setPOMs(poms.filter(p => p.id !== id));
    }
  };

  const handleDuplicate = (pom: PageObjectModel) => {
    const newPOM = {
      ...pom,
      id: `pom-${Date.now()}`,
      name: `${pom.name}_copy`,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
    };
    setPOMs([newPOM, ...poms]);
  };

  const platformBadgeVariant = (platform: string) => {
    switch (platform) {
      case 'Android': return 'default';
      case 'iOS': return 'secondary';
      case 'Web': return 'outline';
      default: return 'default';
    }
  };

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Page Object Model</h1>
            <p className="text-muted-foreground">
              Gestiona y crea Page Object Models para tus tests automatizados
            </p>
          </div>
          <Button size="lg" onClick={() => navigate('/pom/create')}>
            <Plus className="w-4 h-4 mr-2" />
            Crear POM
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total POMs</p>
                  <p className="text-2xl font-bold">{poms.length}</p>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <FileCode2 className="w-6 h-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Android</p>
                  <p className="text-2xl font-bold">
                    {poms.filter(p => p.platform === 'Android').length}
                  </p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Layers className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">iOS</p>
                  <p className="text-2xl font-bold">
                    {poms.filter(p => p.platform === 'iOS').length}
                  </p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Layers className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Web</p>
                  <p className="text-2xl font-bold">
                    {poms.filter(p => p.platform === 'Web').length}
                  </p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Layers className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar por nombre, descripción o app..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
              
              <div className="flex gap-2">
                <Button
                  variant={platformFilter === 'all' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setPlatformFilter('all')}
                >
                  Todos
                </Button>
                <Button
                  variant={platformFilter === 'Android' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setPlatformFilter('Android')}
                >
                  Android
                </Button>
                <Button
                  variant={platformFilter === 'iOS' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setPlatformFilter('iOS')}
                >
                  iOS
                </Button>
                <Button
                  variant={platformFilter === 'Web' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setPlatformFilter('Web')}
                >
                  Web
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* POMs Grid */}
        {filteredPOMs.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-16 text-center">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                <FileCode2 className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="font-semibold mb-2">No se encontraron POMs</h3>
              <p className="text-sm text-muted-foreground max-w-sm mb-4">
                {searchQuery || platformFilter !== 'all'
                  ? 'Intenta con otros filtros de búsqueda'
                  : 'Comienza creando tu primer Page Object Model'}
              </p>
              {!searchQuery && platformFilter === 'all' && (
                <Button onClick={() => navigate('/pom/create')}>
                  <Plus className="w-4 h-4 mr-2" />
                  Crear primer POM
                </Button>
              )}
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredPOMs.map((pom) => (
              <Card key={pom.id} className="hover:border-primary/50 transition-colors">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <CardTitle className="text-xl">{pom.name}</CardTitle>
                        <Badge variant={platformBadgeVariant(pom.platform)}>
                          {pom.platform}
                        </Badge>
                      </div>
                      <CardDescription>{pom.description}</CardDescription>
                      <p className="text-sm text-muted-foreground mt-1">
                        App: <span className="font-medium">{pom.app}</span>
                      </p>
                    </div>
                    
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => navigate(`/pom/${pom.id}/edit`)}>
                          <Edit className="w-4 h-4 mr-2" />
                          Editar
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDuplicate(pom)}>
                          <Copy className="w-4 h-4 mr-2" />
                          Duplicar
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Download className="w-4 h-4 mr-2" />
                          Exportar
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem 
                          onClick={() => handleDelete(pom.id)}
                          className="text-red-600 focus:text-red-600"
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Eliminar
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  {/* Elements */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-semibold">Elementos</h4>
                      <Badge variant="secondary">{pom.elements.length}</Badge>
                    </div>
                    <div className="space-y-1">
                      {pom.elements.slice(0, 3).map((element, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm">
                          <code className="bg-muted px-2 py-0.5 rounded text-xs font-mono">
                            {element.name}
                          </code>
                          <span className="text-muted-foreground">→</span>
                          <Badge variant="outline" className="text-xs">
                            {element.locatorType}
                          </Badge>
                        </div>
                      ))}
                      {pom.elements.length > 3 && (
                        <p className="text-xs text-muted-foreground">
                          +{pom.elements.length - 3} elementos más
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Methods */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-semibold">Métodos</h4>
                      <Badge variant="secondary">{pom.methods.length}</Badge>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {pom.methods.slice(0, 2).map((method, idx) => (
                        <code key={idx} className="bg-muted px-2 py-0.5 rounded text-xs font-mono">
                          {method}
                        </code>
                      ))}
                      {pom.methods.length > 2 && (
                        <span className="text-xs text-muted-foreground self-center">
                          +{pom.methods.length - 2} más
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(pom.updatedAt).toLocaleDateString('es-ES')}
                      </div>
                      <div>Por {pom.createdBy}</div>
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => navigate(`/pom/${pom.id}/edit`)}
                    >
                      <Eye className="w-3 h-3 mr-2" />
                      Ver detalles
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

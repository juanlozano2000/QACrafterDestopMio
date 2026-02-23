import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { 
  Save, 
  ArrowLeft, 
  Plus, 
  Trash2, 
  FileCode2,
  Sparkles,
  Copy,
  ChevronDown,
  ChevronUp,
  Code2,
  Zap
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

interface POMElement {
  id: string;
  name: string;
  locatorType: 'id' | 'xpath' | 'css' | 'class' | 'name' | 'accessibility-id';
  locatorValue: string;
  description: string;
}

interface POMMethod {
  id: string;
  name: string;
  description: string;
  parameters: string;
}

export default function CreatePOM() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = !!id;

  const [pomName, setPOMName] = useState('');
  const [description, setDescription] = useState('');
  const [app, setApp] = useState('');
  const [platform, setPlatform] = useState<'Android' | 'iOS' | 'Web'>('Android');
  const [elements, setElements] = useState<POMElement[]>([]);
  const [methods, setMethods] = useState<POMMethod[]>([]);
  const [expandedSections, setExpandedSections] = useState({
    elements: true,
    methods: true,
  });

  const addElement = () => {
    const newElement: POMElement = {
      id: `elem-${Date.now()}`,
      name: '',
      locatorType: 'id',
      locatorValue: '',
      description: '',
    };
    setElements([...elements, newElement]);
  };

  const updateElement = (id: string, field: keyof POMElement, value: string) => {
    setElements(elements.map(elem => 
      elem.id === id ? { ...elem, [field]: value } : elem
    ));
  };

  const removeElement = (id: string) => {
    setElements(elements.filter(elem => elem.id !== id));
  };

  const addMethod = () => {
    const newMethod: POMMethod = {
      id: `method-${Date.now()}`,
      name: '',
      description: '',
      parameters: '',
    };
    setMethods([...methods, newMethod]);
  };

  const updateMethod = (id: string, field: keyof POMMethod, value: string) => {
    setMethods(methods.map(method => 
      method.id === id ? { ...method, [field]: value } : method
    ));
  };

  const removeMethod = (id: string) => {
    setMethods(methods.filter(method => method.id !== id));
  };

  const toggleSection = (section: 'elements' | 'methods') => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handleSave = () => {
    if (!pomName.trim()) {
      toast.error('El nombre del POM es requerido');
      return;
    }
    if (!app.trim()) {
      toast.error('El nombre de la aplicación es requerido');
      return;
    }
    if (elements.length === 0) {
      toast.error('Debes agregar al menos un elemento');
      return;
    }

    // Validate elements
    const invalidElements = elements.filter(e => !e.name.trim() || !e.locatorValue.trim());
    if (invalidElements.length > 0) {
      toast.error('Todos los elementos deben tener nombre y locator');
      return;
    }

    toast.success(isEditing ? 'POM actualizado correctamente' : 'POM creado correctamente');
    setTimeout(() => navigate('/pom'), 1000);
  };

  const generateCode = () => {
    let code = `class ${pomName} {\n`;
    code += `  // Platform: ${platform}\n`;
    code += `  // App: ${app}\n\n`;
    
    // Elements
    code += `  // Elements\n`;
    elements.forEach(elem => {
      code += `  get ${elem.name}() {\n`;
      code += `    return driver.findElement(By.${elem.locatorType}('${elem.locatorValue}'));\n`;
      code += `  }\n\n`;
    });

    // Methods
    if (methods.length > 0) {
      code += `  // Methods\n`;
      methods.forEach(method => {
        const params = method.parameters || '';
        code += `  async ${method.name}(${params}) {\n`;
        code += `    // ${method.description}\n`;
        code += `    // TODO: Implement method\n`;
        code += `  }\n\n`;
      });
    }

    code += `}\n\nexport default ${pomName};`;
    
    navigator.clipboard.writeText(code);
    toast.success('Código copiado al portapapeles');
  };

  return (
    <div className="p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => navigate('/pom')}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver a POMs
          </Button>
          
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">
                {isEditing ? 'Editar Page Object Model' : 'Crear Page Object Model'}
              </h1>
              <p className="text-muted-foreground">
                Define los elementos y métodos para tu página o pantalla
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={generateCode} disabled={!pomName || elements.length === 0}>
                <Code2 className="w-4 h-4 mr-2" />
                Generar código
              </Button>
              <Button onClick={handleSave}>
                <Save className="w-4 h-4 mr-2" />
                Guardar POM
              </Button>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {/* Basic Info */}
          <Card>
            <CardHeader>
              <CardTitle>Información básica</CardTitle>
              <CardDescription>
                Datos generales del Page Object Model
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="pom-name">Nombre del POM *</Label>
                  <Input
                    id="pom-name"
                    placeholder="Ej: LoginPage, HomePage, CheckoutPage"
                    value={pomName}
                    onChange={(e) => setPOMName(e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground">
                    Usa PascalCase para el nombre de la clase
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="app-name">Aplicación *</Label>
                  <Input
                    id="app-name"
                    placeholder="Ej: Mi Banco Mobile, Shop App"
                    value={app}
                    onChange={(e) => setApp(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Descripción</Label>
                <Textarea
                  id="description"
                  placeholder="Describe brevemente qué representa esta página..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="platform">Plataforma</Label>
                <Select value={platform} onValueChange={(value: any) => setPlatform(value)}>
                  <SelectTrigger id="platform">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Android">Android</SelectItem>
                    <SelectItem value="iOS">iOS</SelectItem>
                    <SelectItem value="Web">Web</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Elements Section */}
          <Card>
            <CardHeader className="cursor-pointer" onClick={() => toggleSection('elements')}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CardTitle>Elementos de UI</CardTitle>
                  <Badge variant="secondary">{elements.length}</Badge>
                </div>
                <div className="flex items-center gap-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      addElement();
                    }}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Agregar elemento
                  </Button>
                  {expandedSections.elements ? (
                    <ChevronUp className="w-5 h-5" />
                  ) : (
                    <ChevronDown className="w-5 h-5" />
                  )}
                </div>
              </div>
              <CardDescription>
                Define los elementos interactivos de la página (botones, inputs, labels, etc.)
              </CardDescription>
            </CardHeader>
            
            {expandedSections.elements && (
              <CardContent className="space-y-4">
                {elements.length === 0 ? (
                  <div className="text-center py-8">
                    <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto mb-3">
                      <FileCode2 className="w-6 h-6 text-muted-foreground" />
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      No hay elementos definidos aún
                    </p>
                    <Button variant="outline" size="sm" onClick={addElement}>
                      <Plus className="w-4 h-4 mr-2" />
                      Agregar primer elemento
                    </Button>
                  </div>
                ) : (
                  <ScrollArea className="max-h-[500px]">
                    <div className="space-y-4 pr-4">
                      {elements.map((element, index) => (
                        <Card key={element.id} className="border-border">
                          <CardContent className="p-4">
                            <div className="space-y-3">
                              <div className="flex items-center justify-between mb-2">
                                <Badge variant="outline">Elemento {index + 1}</Badge>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => removeElement(element.id)}
                                >
                                  <Trash2 className="w-4 h-4 text-red-600" />
                                </Button>
                              </div>

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                <div className="space-y-2">
                                  <Label htmlFor={`elem-name-${element.id}`}>Nombre *</Label>
                                  <Input
                                    id={`elem-name-${element.id}`}
                                    placeholder="Ej: loginButton, usernameInput"
                                    value={element.name}
                                    onChange={(e) => updateElement(element.id, 'name', e.target.value)}
                                  />
                                </div>

                                <div className="space-y-2">
                                  <Label htmlFor={`elem-type-${element.id}`}>Tipo de locator *</Label>
                                  <Select 
                                    value={element.locatorType} 
                                    onValueChange={(value: any) => updateElement(element.id, 'locatorType', value)}
                                  >
                                    <SelectTrigger id={`elem-type-${element.id}`}>
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="id">ID</SelectItem>
                                      <SelectItem value="xpath">XPath</SelectItem>
                                      <SelectItem value="css">CSS Selector</SelectItem>
                                      <SelectItem value="class">Class Name</SelectItem>
                                      <SelectItem value="name">Name</SelectItem>
                                      <SelectItem value="accessibility-id">Accessibility ID</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                              </div>

                              <div className="space-y-2">
                                <Label htmlFor={`elem-value-${element.id}`}>Valor del locator *</Label>
                                <Input
                                  id={`elem-value-${element.id}`}
                                  placeholder={
                                    element.locatorType === 'id' ? 'Ej: com.app:id/button_login' :
                                    element.locatorType === 'xpath' ? 'Ej: //*[@text="Login"]' :
                                    element.locatorType === 'css' ? 'Ej: .btn-login' :
                                    'Valor del locator'
                                  }
                                  value={element.locatorValue}
                                  onChange={(e) => updateElement(element.id, 'locatorValue', e.target.value)}
                                  className="font-mono text-sm"
                                />
                              </div>

                              <div className="space-y-2">
                                <Label htmlFor={`elem-desc-${element.id}`}>Descripción</Label>
                                <Input
                                  id={`elem-desc-${element.id}`}
                                  placeholder="Ej: Botón principal de login"
                                  value={element.description}
                                  onChange={(e) => updateElement(element.id, 'description', e.target.value)}
                                />
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </ScrollArea>
                )}
              </CardContent>
            )}
          </Card>

          {/* Methods Section */}
          <Card>
            <CardHeader className="cursor-pointer" onClick={() => toggleSection('methods')}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CardTitle>Métodos de acción</CardTitle>
                  <Badge variant="secondary">{methods.length}</Badge>
                </div>
                <div className="flex items-center gap-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      addMethod();
                    }}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Agregar método
                  </Button>
                  {expandedSections.methods ? (
                    <ChevronUp className="w-5 h-5" />
                  ) : (
                    <ChevronDown className="w-5 h-5" />
                  )}
                </div>
              </div>
              <CardDescription>
                Define métodos reutilizables para interactuar con la página
              </CardDescription>
            </CardHeader>
            
            {expandedSections.methods && (
              <CardContent className="space-y-4">
                {methods.length === 0 ? (
                  <div className="text-center py-8">
                    <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto mb-3">
                      <Zap className="w-6 h-6 text-muted-foreground" />
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      No hay métodos definidos aún
                    </p>
                    <Button variant="outline" size="sm" onClick={addMethod}>
                      <Plus className="w-4 h-4 mr-2" />
                      Agregar primer método
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {methods.map((method, index) => (
                      <Card key={method.id} className="border-border">
                        <CardContent className="p-4">
                          <div className="space-y-3">
                            <div className="flex items-center justify-between mb-2">
                              <Badge variant="outline">Método {index + 1}</Badge>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => removeMethod(method.id)}
                              >
                                <Trash2 className="w-4 h-4 text-red-600" />
                              </Button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              <div className="space-y-2">
                                <Label htmlFor={`method-name-${method.id}`}>Nombre del método</Label>
                                <Input
                                  id={`method-name-${method.id}`}
                                  placeholder="Ej: login, clickSubmit, fillForm"
                                  value={method.name}
                                  onChange={(e) => updateMethod(method.id, 'name', e.target.value)}
                                />
                              </div>

                              <div className="space-y-2">
                                <Label htmlFor={`method-params-${method.id}`}>Parámetros</Label>
                                <Input
                                  id={`method-params-${method.id}`}
                                  placeholder="Ej: username, password"
                                  value={method.parameters}
                                  onChange={(e) => updateMethod(method.id, 'parameters', e.target.value)}
                                  className="font-mono text-sm"
                                />
                              </div>
                            </div>

                            <div className="space-y-2">
                              <Label htmlFor={`method-desc-${method.id}`}>Descripción</Label>
                              <Textarea
                                id={`method-desc-${method.id}`}
                                placeholder="Describe qué hace este método..."
                                value={method.description}
                                onChange={(e) => updateMethod(method.id, 'description', e.target.value)}
                                rows={2}
                              />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            )}
          </Card>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" onClick={() => navigate('/pom')}>
              Cancelar
            </Button>
            <Button onClick={handleSave}>
              <Save className="w-4 h-4 mr-2" />
              {isEditing ? 'Actualizar POM' : 'Crear POM'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { 
  Search, 
  FileCode, 
  Sparkles, 
  Copy, 
  CheckCircle2,
  XCircle,
  Filter,
  Download
} from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';

interface MappedButton {
  id: string;
  text: string;
  resourceId: string;
  className: string;
  bounds: string;
  clickable: boolean;
  enabled: boolean;
  xpath: string;
}

export default function ButtonExplorer() {
  const [xmlInput, setXmlInput] = useState('');
  const [mappedButtons, setMappedButtons] = useState<MappedButton[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isConverting, setIsConverting] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [filterClickable, setFilterClickable] = useState(false);

  const parseXML = () => {
    setIsConverting(true);
    
    // Simulate parsing delay
    setTimeout(() => {
      try {
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(xmlInput, 'text/xml');
        
        // Check for parsing errors
        const parserError = xmlDoc.querySelector('parsererror');
        if (parserError) {
          alert('Error al parsear XML. Verifica que el formato sea válido.');
          setIsConverting(false);
          return;
        }

        const buttons: MappedButton[] = [];
        let buttonIndex = 0;

        // Find all clickable elements (buttons, text views with click, etc.)
        const allNodes = xmlDoc.querySelectorAll('*');
        
        allNodes.forEach((node) => {
          const clickable = node.getAttribute('clickable') === 'true';
          const enabled = node.getAttribute('enabled') !== 'false';
          const resourceId = node.getAttribute('resource-id') || '';
          const className = node.getAttribute('class') || '';
          const text = node.getAttribute('text') || node.getAttribute('content-desc') || '';
          const bounds = node.getAttribute('bounds') || '';
          
          // Include buttons, clickable items, or items with text
          if ((clickable || className.toLowerCase().includes('button') || text) && enabled) {
            // Generate XPath
            const xpath = generateXPath(node, xmlDoc);
            
            buttons.push({
              id: `btn-${buttonIndex++}`,
              text: text || `[${className.split('.').pop() || 'Element'}]`,
              resourceId,
              className,
              bounds,
              clickable,
              enabled,
              xpath
            });
          }
        });

        setMappedButtons(buttons);
        setIsConverting(false);
      } catch (error) {
        console.error('Error parsing XML:', error);
        alert('Error al procesar el XML. Verifica el formato.');
        setIsConverting(false);
      }
    }, 800);
  };

  const generateXPath = (node: Element, doc: Document): string => {
    // Simple XPath generator
    const className = node.getAttribute('class') || '';
    const resourceId = node.getAttribute('resource-id') || '';
    const text = node.getAttribute('text') || '';
    
    if (resourceId) {
      return `//*[@resource-id="${resourceId}"]`;
    } else if (text) {
      return `//*[@text="${text}"]`;
    } else if (className) {
      return `//${className.split('.').pop()}`;
    }
    return '//*';
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredButtons = mappedButtons.filter((button) => {
    const matchesSearch = 
      button.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
      button.resourceId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      button.className.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = !filterClickable || button.clickable;
    
    return matchesSearch && matchesFilter;
  });

  const exportMapping = () => {
    const mapping = filteredButtons.map(btn => ({
      text: btn.text,
      resourceId: btn.resourceId,
      xpath: btn.xpath
    }));
    
    const blob = new Blob([JSON.stringify(mapping, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `button-mapping-${Date.now()}.json`;
    a.click();
  };

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Explorador de botones</h1>
          <p className="text-muted-foreground">
            Analiza XML de jerarquía de UI y mapea todos los elementos interactivos automáticamente
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Input Section */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileCode className="w-5 h-5" />
                  XML de jerarquía
                </CardTitle>
                <CardDescription>
                  Pega el XML completo de la jerarquía de UI de tu aplicación mobile
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="xml-input">Contenido XML</Label>
                  <Textarea
                    id="xml-input"
                    placeholder="<?xml version='1.0' encoding='UTF-8' standalone='yes' ?>&#10;<hierarchy rotation='0'>&#10;  <node class='android.widget.Button' text='Login' ...>&#10;  </node>&#10;</hierarchy>"
                    value={xmlInput}
                    onChange={(e) => setXmlInput(e.target.value)}
                    className="font-mono text-sm min-h-[400px] resize-none"
                  />
                  <p className="text-xs text-muted-foreground mt-2">
                    Usa el comando <code className="bg-muted px-1 py-0.5 rounded">adb shell uiautomator dump</code> para obtener el XML
                  </p>
                </div>

                <Button 
                  onClick={parseXML} 
                  disabled={!xmlInput.trim() || isConverting}
                  className="w-full"
                  size="lg"
                >
                  {isConverting ? (
                    <>
                      <Sparkles className="w-4 h-4 mr-2 animate-spin" />
                      Analizando...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Convertir y mapear
                    </>
                  )}
                </Button>

                {mappedButtons.length > 0 && (
                  <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                    <div>
                      <p className="font-medium">Elementos encontrados</p>
                      <p className="text-sm text-muted-foreground">
                        {mappedButtons.length} elementos mapeados
                      </p>
                    </div>
                    <Badge variant="default" className="text-lg px-3 py-1">
                      {mappedButtons.length}
                    </Badge>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Results Section */}
          <div className="space-y-4">
            {mappedButtons.length === 0 ? (
              <Card className="h-full">
                <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                    <Search className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <h3 className="font-semibold mb-2">Sin resultados aún</h3>
                  <p className="text-sm text-muted-foreground max-w-sm">
                    Pega el XML de jerarquía y presiona "Convertir y mapear" para ver todos los elementos interactivos
                  </p>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <Search className="w-5 h-5" />
                      Elementos mapeados
                    </span>
                    <Button variant="outline" size="sm" onClick={exportMapping}>
                      <Download className="w-4 h-4 mr-2" />
                      Exportar
                    </Button>
                  </CardTitle>
                  <CardDescription>
                    {filteredButtons.length} de {mappedButtons.length} elementos
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Search Bar */}
                  <div className="space-y-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        placeholder="Buscar por texto, resource-id o clase..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-9"
                      />
                    </div>

                    <div className="flex items-center gap-2">
                      <Button
                        variant={filterClickable ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setFilterClickable(!filterClickable)}
                      >
                        <Filter className="w-3 h-3 mr-2" />
                        Solo clickables
                      </Button>
                      {searchQuery && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSearchQuery('')}
                        >
                          <XCircle className="w-3 h-3 mr-2" />
                          Limpiar
                        </Button>
                      )}
                    </div>
                  </div>

                  {/* Button List */}
                  <ScrollArea className="h-[500px]">
                    <div className="space-y-3 pr-4">
                      {filteredButtons.length === 0 ? (
                        <div className="text-center py-8">
                          <p className="text-sm text-muted-foreground">
                            No se encontraron elementos con esos filtros
                          </p>
                        </div>
                      ) : (
                        filteredButtons.map((button) => (
                          <Card key={button.id} className="border-border hover:border-primary/50 transition-colors">
                            <CardContent className="p-4">
                              <div className="space-y-3">
                                {/* Header */}
                                <div className="flex items-start justify-between gap-3">
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1">
                                      <h4 className="font-semibold truncate">
                                        {button.text}
                                      </h4>
                                      {button.clickable && (
                                        <Badge variant="default" className="text-xs">
                                          Clickable
                                        </Badge>
                                      )}
                                    </div>
                                    {button.resourceId && (
                                      <p className="text-xs text-muted-foreground truncate">
                                        ID: {button.resourceId}
                                      </p>
                                    )}
                                  </div>
                                </div>

                                {/* Details */}
                                <div className="space-y-2 text-xs">
                                  <div className="flex items-start gap-2">
                                    <span className="text-muted-foreground font-medium min-w-[60px]">Clase:</span>
                                    <span className="font-mono text-foreground break-all">
                                      {button.className.split('.').pop()}
                                    </span>
                                  </div>
                                  
                                  <div className="flex items-start gap-2">
                                    <span className="text-muted-foreground font-medium min-w-[60px]">XPath:</span>
                                    <code className="flex-1 bg-muted px-2 py-1 rounded font-mono break-all">
                                      {button.xpath}
                                    </code>
                                  </div>

                                  {button.bounds && (
                                    <div className="flex items-start gap-2">
                                      <span className="text-muted-foreground font-medium min-w-[60px]">Bounds:</span>
                                      <span className="font-mono text-muted-foreground">
                                        {button.bounds}
                                      </span>
                                    </div>
                                  )}
                                </div>

                                {/* Actions */}
                                <div className="flex gap-2 pt-2 border-t border-border">
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    className="flex-1"
                                    onClick={() => copyToClipboard(button.xpath, button.id)}
                                  >
                                    {copiedId === button.id ? (
                                      <>
                                        <CheckCircle2 className="w-3 h-3 mr-2 text-green-600" />
                                        Copiado
                                      </>
                                    ) : (
                                      <>
                                        <Copy className="w-3 h-3 mr-2" />
                                        Copiar XPath
                                      </>
                                    )}
                                  </Button>
                                  {button.resourceId && (
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      className="flex-1"
                                      onClick={() => copyToClipboard(button.resourceId, `${button.id}-id`)}
                                    >
                                      {copiedId === `${button.id}-id` ? (
                                        <>
                                          <CheckCircle2 className="w-3 h-3 mr-2 text-green-600" />
                                          Copiado
                                        </>
                                      ) : (
                                        <>
                                          <Copy className="w-3 h-3 mr-2" />
                                          Copiar ID
                                        </>
                                      )}
                                    </Button>
                                  )}
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))
                      )}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import {
  Upload,
  FileText,
  Search,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Send,
  FolderOpen,
  Code,
  Clock,
  Check,
  X
} from 'lucide-react';
import { toast } from 'sonner';

export default function ALM() {
  const [junitFile, setJunitFile] = useState<File | null>(null);
  const [junitContent, setJunitContent] = useState<string>('');
  const [jsonContent, setJsonContent] = useState<string>('');
  const [isTransformed, setIsTransformed] = useState(false);
  const [isImpacting, setIsImpacting] = useState(false);
  const [searchPath, setSearchPath] = useState('');
  const [lastJunitInfo, setLastJunitInfo] = useState<any>(null);

  // Precargar el último junit.xml al montar el componente
  useEffect(() => {
    const lastJunit = localStorage.getItem('qa-desktop-last-junit');
    if (lastJunit) {
      const data = JSON.parse(lastJunit);
      setLastJunitInfo(data);
      // No cargar automáticamente, solo mostrar la información
    }
  }, []);

  // Función para cargar el último junit guardado
  const handleLoadLastJunit = () => {
    if (lastJunitInfo) {
      setJunitContent(lastJunitInfo.content);
      setJunitFile(null);
      setIsTransformed(false);
      setJsonContent('');
      toast.success('Último archivo junit.xml cargado');
    }
  };

  // Formatear fecha y hora
  const formatDateTime = (isoString: string) => {
    const date = new Date(isoString);
    return {
      date: date.toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', year: 'numeric' }),
      time: date.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' })
    };
  };

  // Función para eliminar archivo adjunto
  const handleRemoveFile = () => {
    setJunitFile(null);
    setJunitContent('');
    setIsTransformed(false);
    setJsonContent('');
    toast.info('Archivo eliminado');
  };

  // Simular carga de archivo
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!file.name.endsWith('.xml')) {
        toast.error('Por favor selecciona un archivo XML válido');
        return;
      }

      setJunitFile(file);
      
      // Simular lectura del archivo
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        setJunitContent(content);
        setIsTransformed(false);
        setJsonContent('');
        
        // Guardar en localStorage como último archivo
        localStorage.setItem('qa-desktop-last-junit', JSON.stringify({
          name: file.name,
          content: content,
          timestamp: new Date().toISOString()
        }));
        
        toast.success(`Archivo ${file.name} cargado correctamente`);
      };
      reader.readAsText(file);
    }
  };

  // Simular búsqueda de archivo
  const handleSearchFile = () => {
    if (!searchPath.trim()) {
      toast.error('Por favor ingresa una ruta válida');
      return;
    }

    // Simular búsqueda y carga de archivo
    const mockXmlContent = `<?xml version="1.0" encoding="UTF-8"?>
<testsuite name="Test Suite" tests="5" failures="1" errors="0" skipped="0" time="123.456">
  <testcase name="test_login_success" classname="tests.LoginTests" time="2.34">
    <system-out>Login successful</system-out>
  </testcase>
  <testcase name="test_checkout_process" classname="tests.CheckoutTests" time="3.12">
    <failure message="Element not found" type="AssertionError">
      Expected element 'checkout-button' but was not found
    </failure>
  </testcase>
  <testcase name="test_profile_update" classname="tests.ProfileTests" time="1.45">
    <system-out>Profile updated successfully</system-out>
  </testcase>
</testsuite>`;

    setJunitContent(mockXmlContent);
    setJunitFile(null);
    setIsTransformed(false);
    setJsonContent('');
    
    // Guardar en localStorage
    localStorage.setItem('qa-desktop-last-junit', JSON.stringify({
      name: searchPath,
      content: mockXmlContent,
      timestamp: new Date().toISOString()
    }));
    
    toast.success(`Archivo encontrado: ${searchPath}`);
    setSearchPath('');
  };

  // Transformar XML a JSON
  const handleTransform = () => {
    if (!junitContent) {
      toast.error('No hay contenido XML para transformar');
      return;
    }

    // Simular transformación de XML a JSON
    const mockJsonResult = {
      testSuite: {
        name: "Test Suite",
        tests: 5,
        failures: 1,
        errors: 0,
        skipped: 0,
        time: 123.456,
        testCases: [
          {
            name: "test_login_success",
            className: "tests.LoginTests",
            time: 2.34,
            status: "passed",
            output: "Login successful"
          },
          {
            name: "test_checkout_process",
            className: "tests.CheckoutTests",
            time: 3.12,
            status: "failed",
            failure: {
              message: "Element not found",
              type: "AssertionError",
              details: "Expected element 'checkout-button' but was not found"
            }
          },
          {
            name: "test_profile_update",
            className: "tests.ProfileTests",
            time: 1.45,
            status: "passed",
            output: "Profile updated successfully"
          }
        ]
      }
    };

    const jsonString = JSON.stringify(mockJsonResult, null, 2);
    setJsonContent(jsonString);
    setIsTransformed(true);
    toast.success('Transformación a JSON completada');
  };

  // Impactar en ALM
  const handleImpactALM = async () => {
    if (!isTransformed || !jsonContent) {
      toast.error('Primero debes transformar el XML a JSON');
      return;
    }

    setIsImpacting(true);

    // Simular llamada a API de ALM
    setTimeout(() => {
      setIsImpacting(false);
      toast.success('Resultados impactados en ALM correctamente', {
        description: 'Se actualizaron 5 test cases en ALM'
      });
    }, 2000);
  };

  const getTestStats = () => {
    if (!junitContent) return null;

    // Parsear estadísticas básicas del XML (simulado)
    return {
      total: 5,
      passed: 4,
      failed: 1,
      skipped: 0,
      duration: '2m 3s'
    };
  };

  const stats = getTestStats();

  return (
    <div className="p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold mb-2">ALM</h1>
          <p className="text-slate-600">
            Carga archivos junit.xml, transfórmalos a JSON e impacta en ALM
          </p>
        </div>

        {/* Last JUnit File Info */}
        {lastJunitInfo && !junitContent && (
          <Card className="border-blue-200 bg-blue-50/50">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
                    <FileText className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900 mb-1">
                      Último archivo: {lastJunitInfo.name}
                    </p>
                    <div className="flex items-center gap-3 text-sm text-slate-600">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        <span>
                          {formatDateTime(lastJunitInfo.timestamp).date} - {formatDateTime(lastJunitInfo.timestamp).time}
                        </span>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        Guardado
                      </Badge>
                    </div>
                  </div>
                </div>
                <Button onClick={handleLoadLastJunit} variant="default" size="sm">
                  <Check className="w-4 h-4 mr-2" />
                  Seleccionar
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Upload Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Upload File */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Cargar archivo</CardTitle>
              <CardDescription>
                Selecciona un archivo junit.xml desde tu equipo
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="border-2 border-dashed rounded-lg p-6 text-center hover:border-primary transition-colors cursor-pointer">
                  <input
                    type="file"
                    id="junit-file"
                    accept=".xml"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <label htmlFor="junit-file" className="cursor-pointer">
                    <Upload className="w-10 h-10 mx-auto mb-3 text-slate-400" />
                    <p className="text-sm font-medium mb-1">
                      Click para seleccionar archivo
                    </p>
                    <p className="text-xs text-slate-500">
                      Soporta archivos junit.xml
                    </p>
                  </label>
                </div>
                {junitFile && (
                  <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-lg">
                    <FileText className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium flex-1">{junitFile.name}</span>
                    <Badge variant="secondary">XML</Badge>
                    <Button onClick={handleRemoveFile} size="sm" className="ml-2">
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Search File */}
          
        </div>

        {/* Content Preview */}
        {junitContent && (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Contenido cargado</CardTitle>
                  <CardDescription>
                    Vista previa del archivo junit.xml
                  </CardDescription>
                </div>
                {stats && (
                  <div className="flex gap-2">
                    <Badge variant="secondary">
                      Total: {stats.total}
                    </Badge>
                    <Badge variant="default">
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      {stats.passed}
                    </Badge>
                    <Badge variant="destructive">
                      <AlertCircle className="w-3 h-3 mr-1" />
                      {stats.failed}
                    </Badge>
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <div className="bg-slate-900 rounded-lg p-4 overflow-x-auto">
                <pre className="text-xs text-slate-50 font-mono">
                  {junitContent.substring(0, 500)}...
                </pre>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Transformation Section */}
        {junitContent && (
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle>Transformación</CardTitle>
              <CardDescription>
                Convierte el XML a formato JSON para impactar en ALM
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <Button 
                  onClick={handleTransform} 
                  disabled={isTransformed}
                  className="flex-1 max-w-xs"
                >
                  <RefreshCw className={`w-4 h-4 mr-2 ${isTransformed ? '' : ''}`} />
                  {isTransformed ? 'Transformado' : 'Transformar a JSON'}
                </Button>
                {isTransformed && (
                  <div className="flex items-center gap-2 text-green-600">
                    <CheckCircle2 className="w-5 h-5" />
                    <span className="font-medium">Listo para impactar</span>
                  </div>
                )}
              </div>
              
              {jsonContent && (
                <div className="mt-4">
                  <Label className="mb-2 block">JSON generado:</Label>
                  <div className="bg-slate-900 rounded-lg p-4 overflow-x-auto max-h-96">
                    <pre className="text-xs text-green-400 font-mono">
                      {jsonContent}
                    </pre>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Impact ALM Button */}
        {isTransformed && (
          <Card className="border-primary">
            <CardHeader>
              <CardTitle>Impactar en ALM</CardTitle>
              <CardDescription>
                Envía los resultados transformados al sistema ALM
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button 
                size="lg" 
                onClick={handleImpactALM}
                disabled={isImpacting}
                className="w-full"
              >
                {isImpacting ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Impactando en ALM...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Impactar en ALM
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { ArrowLeft, Upload, CheckCircle2, AlertCircle, Code, Search } from 'lucide-react';
import { toast } from 'sonner';

interface Test {
  id: string;
  name: string;
  status: 'passed' | 'failed';
  duration: string;
  device: string;
  platform: string;
}

export default function PublishALM() {
  const location = useLocation();
  const navigate = useNavigate();
  const selectedTests = (location.state?.selectedTests as Test[]) || [];
  
  const [testSetId, setTestSetId] = useState('');
  const [isPublishing, setIsPublishing] = useState(false);
  const [isSyncingBuild, setIsSyncingBuild] = useState(false);
  const [syncStatus, setSyncStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [syncMessage, setSyncMessage] = useState('');

  // Generate JSON preview from selected tests
  const generateJsonReport = () => {
    const report = {
      testSetId: testSetId || 'TS-PENDING',
      timestamp: new Date().toISOString(),
      totalTests: selectedTests.length,
      passedTests: selectedTests.filter(t => t.status === 'passed').length,
      failedTests: selectedTests.filter(t => t.status === 'failed').length,
      tests: selectedTests.map(test => ({
        id: test.id,
        name: test.name,
        status: test.status,
        duration: test.duration,
        device: test.device,
        platform: test.platform,
        executedAt: new Date().toISOString(),
      })),
    };
    return JSON.stringify(report, null, 2);
  };

  const jsonPreview = generateJsonReport();

  const handlePublish = () => {
    if (!testSetId.trim()) {
      toast.error('Por favor ingresa un Test Set ID');
      return;
    }

    if (syncStatus !== 'success') {
      toast.error('Debes sincronizar el build con ALM antes de publicar');
      return;
    }

    setIsPublishing(true);
    
    // Simulate ALM publishing
    setTimeout(() => {
      setIsPublishing(false);
      toast.success(`${selectedTests.length} test(s) impactados en ALM correctamente`);
      
      // Navigate back to tests
      setTimeout(() => {
        navigate('/tests');
      }, 1500);
    }, 2500);
  };

  const handleSyncBuild = () => {
    if (!testSetId.trim()) {
      toast.error('Ingresa el Test Set ID para sincronizar');
      return;
    }

    setIsSyncingBuild(true);
    setSyncStatus('idle');
    setSyncMessage('Validando y asociando build con el Test Set...');

    // Simulacion temporal hasta contar con la API real de ALM.
    // Regla actual: solo IDs numericos.
    setTimeout(() => {
      const isValidFormat = /^\d+$/.test(testSetId.trim());

      if (isValidFormat) {
        setSyncStatus('success');
        setSyncMessage('Formato valido. Validacion real pendiente de API ALM.');
        toast.success('Test Set ID valido (simulacion)');
      } else {
        setSyncStatus('error');
        setSyncMessage('ID invalido. Debe contener solo numeros (ej: 4051).');
        toast.error('Formato de Test Set ID invalido');
      }

      setIsSyncingBuild(false);
    }, 1200);
  };

  // Redirect if no tests selected
  useEffect(() => {
    if (selectedTests.length === 0) {
      toast.error('No hay tests seleccionados');
      navigate('/tests');
    }
  }, [selectedTests, navigate]);

  return (
    <div className="p-8">
      <div className="mb-6">
        <Button
          variant="ghost"
          onClick={() => navigate('/tests')}
          className="mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Volver a Test Sets
        </Button>
        <h1 className="text-2xl font-bold text-slate-900">Publicar en ALM</h1>
        <p className="text-slate-600 mt-1">
          Confirma el Test Set ID y revisa el informe antes de impactar en ALM
        </p>
      </div>

      <div className="grid gap-6">
        {/* Test Set ID Input */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="w-5 h-5" />
              Configuración de Publicación
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="testSetId">Test Set ID *</Label>
              <div className="flex items-center gap-2 max-w-xl">
                <Input
                  id="testSetId"
                  placeholder="Ej: 4051"
                  value={testSetId}
                  onChange={(e) => {
                    setTestSetId(e.target.value);
                    setSyncStatus('idle');
                    setSyncMessage('');
                  }}
                />
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={handleSyncBuild}
                  disabled={isSyncingBuild || !testSetId.trim()}
                  title="Sincronizar build con ALM"
                  aria-label="Sincronizar build con ALM"
                >
                  {isSyncingBuild ? (
                    <div className="w-4 h-4 border-2 border-slate-500 border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <Search className="w-4 h-4" />
                  )}
                </Button>
              </div>
              <p className="text-sm text-slate-500">
                Ingresa el identificador numerico del Test Set en ALM donde se publicaran los resultados
              </p>
              {syncMessage && (
                <p
                  className={`text-sm ${
                    syncStatus === 'success'
                      ? 'text-green-700'
                      : syncStatus === 'error'
                      ? 'text-red-700'
                      : 'text-slate-600'
                  }`}
                >
                  {syncMessage}
                </p>
              )}
            </div>

            {/* Summary */}
            <div className="flex items-center gap-6 p-4 bg-slate-50 rounded-lg border">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <div>
                  <div className="text-sm text-slate-600">Tests exitosos</div>
                  <div className="text-xl font-bold text-slate-900">
                    {selectedTests.filter(t => t.status === 'passed').length}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-red-600" />
                <div>
                  <div className="text-sm text-slate-600">Tests fallidos</div>
                  <div className="text-xl font-bold text-slate-900">
                    {selectedTests.filter(t => t.status === 'failed').length}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Code className="w-5 h-5 text-slate-600" />
                <div>
                  <div className="text-sm text-slate-600">Total tests</div>
                  <div className="text-xl font-bold text-slate-900">
                    {selectedTests.length}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* JSON Preview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Code className="w-5 h-5" />
              Informe de Preconfirmación (JSON)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Label>Vista previa del informe que se enviará a ALM</Label>
              <Textarea
                value={jsonPreview}
                readOnly
                className="font-mono text-xs h-96 resize-none bg-slate-50"
              />
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3">
          <Button
            variant="outline"
            onClick={() => navigate('/tests')}
            disabled={isPublishing}
          >
            Cancelar
          </Button>
          <Button
            onClick={handlePublish}
            disabled={!testSetId.trim() || isPublishing || syncStatus !== 'success'}
            className="min-w-[180px]"
          >
            {isPublishing ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                Publicando...
              </>
            ) : (
              <>
                <Upload className="w-4 h-4 mr-2" />
                Impactar en ALM
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}

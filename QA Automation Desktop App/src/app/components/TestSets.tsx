import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { BACKEND_URL, BROWSERSTACK_PROJECT_ID } from '../../config';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Checkbox } from './ui/checkbox';
import {
  Search,
  Filter,
  ChevronDown,
  ChevronRight,
  CheckCircle2,
  XCircle,
  Upload,
  Calendar,
  Clock,
  Smartphone,
  Package,
  RefreshCw,
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Separator } from './ui/separator';
import { toast } from 'sonner';

interface Test {
  id: string;
  name: string;
  status: 'passed' | 'failed';
  duration: string;
  device: string;
  platform: string;
}

interface TestSet {
  id: string;
  buildName: string;
  executedAt: string;
  date: string;
  platform: string;
  totalTests: number;
  passedTests: number;
  failedTests: number;
  tests: Test[];
}

export default function TestSets() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [platformFilter, setPlatformFilter] = useState('all');
  const [expandedSets, setExpandedSets] = useState<Set<string>>(new Set());
  const [selectedTests, setSelectedTests] = useState<Set<string>>(new Set());
  const [testSets, setTestSets] = useState<TestSet[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchBuilds = async () => {
    try {
      setIsLoading(true);
      const url = `${BACKEND_URL}/api/projects/${BROWSERSTACK_PROJECT_ID}/builds?limit=100&offset=0`;
      const response = await fetch(url);

      if (!response.ok) throw new Error('Error al obtener los builds');

      const data = await response.json();
      
      // The new endpoint returns { id, name, builds: [...], pagination: {...} }
      // Extract the builds array and map to TestSet format
      const buildsArray = Array.isArray(data.builds) ? data.builds : [];
      const mappedTestSets = buildsArray.map((build: any) => ({
        id: build.build_id || build.id || build.name,
        buildName: build.name || 'Sin nombre',
        executedAt: build.duration ? `${build.duration} seg` : 'N/A',
        date: build.finished_at || build.started_at || 'Reciente',
        platform: build.name?.toLowerCase().includes('android') ? 'Android' : build.name?.toLowerCase().includes('ios') ? 'iOS' : 'Unknown',
        totalTests: build.status_stats?.aggregate || 0,
        passedTests: build.status_stats?.passed || 0,
        failedTests: build.status_stats?.failed || 0,
        tests: [],
      }));
      
      setTestSets(mappedTestSets);
    } catch (error) {
      console.error('Error fetching builds:', error);
      toast.error('Error de conexión con el backend de QACrafter');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchBuilds();
  }, []);

  const handleRefresh = () => {
    setIsRefreshing(true);
    fetchBuilds();
    toast.success('Actualizando test sets...');
  };

  const toggleSetExpansion = (setId: string) => {
    const newExpanded = new Set(expandedSets);
    if (newExpanded.has(setId)) {
      newExpanded.delete(setId);
    } else {
      newExpanded.add(setId);
    }
    setExpandedSets(newExpanded);
  };

  const toggleTestSelection = (testId: string) => {
    const newSelected = new Set(selectedTests);
    if (newSelected.has(testId)) {
      newSelected.delete(testId);
    } else {
      newSelected.add(testId);
    }
    setSelectedTests(newSelected);
  };

  const toggleSetSelection = (testSet: TestSet, checked: boolean) => {
    const newSelected = new Set(selectedTests);
    testSet.tests.forEach((test) => {
      if (checked) {
        newSelected.add(test.id);
      } else {
        newSelected.delete(test.id);
      }
    });
    setSelectedTests(newSelected);
  };

  const isSetFullySelected = (testSet: TestSet): boolean => {
    return testSet.tests.every((test) => selectedTests.has(test.id));
  };

  const filteredTestSets = testSets.filter((set) => {
    const matchesSearch = set.buildName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPlatform = platformFilter === 'all' || set.platform === platformFilter;
    return matchesSearch && matchesPlatform;
  });

  const handleImpactALM = () => {
    if (selectedTests.size === 0) {
      toast.error('Selecciona al menos un test para impactar en ALM');
      return;
    }

    const allTests = testSets.flatMap((set) => set.tests);
    const selectedTestObjects = allTests.filter(test => selectedTests.has(test.id));

    navigate('/alm/publish', { state: { selectedTests: selectedTestObjects } });
  };

  if (isLoading && testSets.length === 0) {
    return (
      <div className="p-8">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Test Sets</CardTitle>
                <p className="text-sm text-slate-500 mt-1">
                  Visualiza test sets ejecutados y selecciona tests para impactar en ALM
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handleRefresh}
                  disabled={isRefreshing}
                  className="relative"
                >
                  <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                </Button>
                <Button onClick={handleImpactALM} disabled={selectedTests.size === 0}>
                  <Upload className="w-4 h-4 mr-2" />
                  Impactar en ALM ({selectedTests.size})
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex gap-3 mb-6">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input
                  placeholder="Buscar por nombre de build..."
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

            <div className="text-center py-12 border rounded-lg">
              <Package className="w-12 h-12 mx-auto text-slate-300 mb-3" />
              <p className="text-slate-600 mb-2">Cargando test sets</p>
              <p className="text-sm text-slate-500">Estamos consultando los resultados ejecutados</p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-8">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Test Sets</CardTitle>
              <p className="text-sm text-slate-500 mt-1">
                Visualiza test sets ejecutados y selecciona tests para impactar en ALM
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="relative"
              >
                <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              </Button>
              <Button onClick={handleImpactALM} disabled={selectedTests.size === 0}>
                <Upload className="w-4 h-4 mr-2" />
                Impactar en ALM ({selectedTests.size})
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                placeholder="Buscar por nombre de build..."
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

          <div className="space-y-4">
            {filteredTestSets.length > 0 ? (
              filteredTestSets.map((testSet) => (
                <Card key={testSet.id} className="overflow-hidden">
                  <div className="p-4 bg-slate-50 border-b">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 flex-1">
                        <button
                          onClick={() => toggleSetExpansion(testSet.id)}
                          className="flex items-center gap-2 hover:text-primary transition-colors"
                        >
                          {expandedSets.has(testSet.id) ? (
                            <ChevronDown className="w-5 h-5 text-slate-400" />
                          ) : (
                            <ChevronRight className="w-5 h-5 text-slate-400" />
                          )}
                          <Package className="w-5 h-5 text-primary" />
                          <div className="text-left">
                            <h3 className="font-semibold">{testSet.buildName}</h3>
                            <div className="flex items-center gap-3 text-sm text-slate-500 mt-0.5">
                              <span className="flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                {testSet.date}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {testSet.executedAt}
                              </span>
                              <Badge variant="outline" className="text-xs">
                                <Smartphone className="w-3 h-3 mr-1" />
                                {testSet.platform}
                              </Badge>
                            </div>
                          </div>
                        </button>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="text-sm font-medium text-slate-900">
                            {testSet.totalTests} tests
                          </div>
                          <div className="flex items-center gap-3 text-sm mt-1">
                            <span className="flex items-center gap-1 text-green-600">
                              <CheckCircle2 className="w-3 h-3" />
                              {testSet.passedTests}
                            </span>
                            <span className="flex items-center gap-1 text-red-600">
                              <XCircle className="w-3 h-3" />
                              {testSet.failedTests}
                            </span>
                          </div>
                        </div>
                        <div className="w-20">
                          <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-green-500"
                              style={{
                                width: `${(testSet.totalTests > 0 ? testSet.passedTests / testSet.totalTests : 0) * 100}%`,
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {expandedSets.has(testSet.id) && (
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-medium text-slate-700">
                          Tests ({testSet.tests.length})
                        </span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toggleSetSelection(testSet, !isSetFullySelected(testSet))}
                        >
                          {isSetFullySelected(testSet) ? 'Deseleccionar todos' : 'Seleccionar todos'}
                        </Button>
                      </div>
                      <div className="space-y-2">
                        {testSet.tests.map((test) => (
                          <div
                            key={test.id}
                            onClick={() => toggleTestSelection(test.id)}
                            className="flex items-center gap-3 p-3 rounded-lg border hover:bg-slate-50 transition-colors cursor-pointer"
                          >
                            <Checkbox
                              checked={selectedTests.has(test.id)}
                              onCheckedChange={() => toggleTestSelection(test.id)}
                              onClick={(e) => e.stopPropagation()}
                            />
                            <div className="flex-1 flex items-center gap-3">
                              {test.status === 'passed' ? (
                                <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                              ) : (
                                <XCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
                              )}
                              <div className="flex-1">
                                <div className="font-medium">{test.name}</div>
                                <div className="text-sm text-slate-500">
                                  {test.device} • {test.duration}
                                </div>
                              </div>
                            </div>
                            <Badge
                              variant={test.status === 'passed' ? 'default' : 'destructive'}
                              className={
                                test.status === 'passed'
                                  ? 'bg-green-100 text-green-700 border-green-200'
                                  : 'bg-red-100 text-red-700 border-red-200'
                              }
                            >
                              {test.status === 'passed' ? 'Passed' : 'Failed'}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </Card>
              ))
            ) : (
              <div className="text-center py-12 border rounded-lg">
                <Package className="w-12 h-12 mx-auto text-slate-300 mb-3" />
                <p className="text-slate-600 mb-2">No se encontraron test sets</p>
                <p className="text-sm text-slate-500">Los test sets ejecutados aparecerán aquí</p>
              </div>
            )}
          </div>

          {selectedTests.size > 0 && (
            <>
              <Separator className="my-6" />
              <div className="flex items-center justify-between p-4 bg-primary/5 rounded-lg">
                <div className="text-sm">
                  <span className="font-medium">{selectedTests.size} test(s) seleccionado(s)</span>
                  <span className="text-slate-500 ml-2">para impactar en ALM</span>
                </div>
                <Button onClick={handleImpactALM}>
                  <Upload className="w-4 h-4 mr-2" />
                  Confirmar impacto
                </Button>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
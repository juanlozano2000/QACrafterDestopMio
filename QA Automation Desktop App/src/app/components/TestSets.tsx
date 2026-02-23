import { useState } from 'react';
import { useNavigate } from 'react-router';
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
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Mock data: Test Sets agrupados por ejecución
  const testSets: TestSet[] = [
    {
      id: 'set-001',
      buildName: 'Build #245 - Sprint 12',
      executedAt: '10 min ago',
      date: '20 Feb 2026, 14:30',
      platform: 'Android',
      totalTests: 18,
      passedTests: 15,
      failedTests: 3,
      tests: [
        { id: 't1', name: 'Login Flow', status: 'passed', duration: '2m 34s', device: 'Pixel 6', platform: 'Android' },
        { id: 't2', name: 'Checkout Process', status: 'failed', duration: '3m 12s', device: 'Pixel 6', platform: 'Android' },
        { id: 't3', name: 'Search Functionality', status: 'passed', duration: '1m 45s', device: 'Pixel 6', platform: 'Android' },
        { id: 't4', name: 'Profile Update', status: 'passed', duration: '2m 10s', device: 'Pixel 6', platform: 'Android' },
        { id: 't5', name: 'Cart Management', status: 'failed', duration: '0m 52s', device: 'Galaxy S22', platform: 'Android' },
        { id: 't6', name: 'Wishlist Feature', status: 'passed', duration: '1m 30s', device: 'Galaxy S22', platform: 'Android' },
        { id: 't7', name: 'Password Reset', status: 'passed', duration: '2m 05s', device: 'Galaxy S22', platform: 'Android' },
        { id: 't8', name: 'Push Notifications', status: 'failed', duration: '1m 12s', device: 'Pixel 6', platform: 'Android' },
      ],
    },
    {
      id: 'set-002',
      buildName: 'Build #244 - Hotfix',
      executedAt: '2 hours ago',
      date: '20 Feb 2026, 12:15',
      platform: 'iOS',
      totalTests: 12,
      passedTests: 11,
      failedTests: 1,
      tests: [
        { id: 't9', name: 'Login Flow', status: 'passed', duration: '2m 28s', device: 'iPhone 14', platform: 'iOS' },
        { id: 't10', name: 'Checkout Process', status: 'passed', duration: '3m 05s', device: 'iPhone 14', platform: 'iOS' },
        { id: 't11', name: 'Search Functionality', status: 'passed', duration: '1m 40s', device: 'iPhone 14', platform: 'iOS' },
        { id: 't12', name: 'Profile Update', status: 'failed', duration: '0m 48s', device: 'iPhone 13', platform: 'iOS' },
        { id: 't13', name: 'Cart Management', status: 'passed', duration: '2m 15s', device: 'iPhone 13', platform: 'iOS' },
      ],
    },
    {
      id: 'set-003',
      buildName: 'Build #243 - Regression',
      executedAt: '1 day ago',
      date: '19 Feb 2026, 16:45',
      platform: 'Android',
      totalTests: 25,
      passedTests: 25,
      failedTests: 0,
      tests: [
        { id: 't14', name: 'Login Flow', status: 'passed', duration: '2m 30s', device: 'Pixel 6', platform: 'Android' },
        { id: 't15', name: 'Checkout Process', status: 'passed', duration: '3m 10s', device: 'Pixel 6', platform: 'Android' },
        { id: 't16', name: 'Search Functionality', status: 'passed', duration: '1m 50s', device: 'Galaxy S22', platform: 'Android' },
        { id: 't17', name: 'Profile Update', status: 'passed', duration: '2m 00s', device: 'Galaxy S22', platform: 'Android' },
      ],
    },
  ];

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

  const isSetPartiallySelected = (testSet: TestSet): boolean => {
    const selectedCount = testSet.tests.filter((test) => selectedTests.has(test.id)).length;
    return selectedCount > 0 && selectedCount < testSet.tests.length;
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
    
    // Collect all selected test objects
    const allTests = testSets.flatMap(set => set.tests);
    const selectedTestObjects = allTests.filter(test => selectedTests.has(test.id));
    
    // Navigate to publish ALM screen with selected tests
    navigate('/alm/publish', { state: { selectedTests: selectedTestObjects } });
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    // Simulate a refresh operation
    setTimeout(() => {
      setIsRefreshing(false);
      toast.success('Test sets actualizados');
    }, 2000);
  };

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
          {/* Filters */}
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

          {/* Test Sets List */}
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
                                width: `${(testSet.passedTests / testSet.totalTests) * 100}%`,
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Expanded Test List */}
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
                              className={test.status === 'passed' ? 'bg-green-100 text-green-700 border-green-200' : 'bg-red-100 text-red-700 border-red-200'}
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
                <p className="text-sm text-slate-500">
                  Los test sets ejecutados aparecerán aquí
                </p>
              </div>
            )}
          </div>

          {/* Summary Footer */}
          {selectedTests.size > 0 && (
            <>
              <Separator className="my-6" />
              <div className="flex items-center justify-between p-4 bg-primary/5 rounded-lg">
                <div className="text-sm">
                  <span className="font-medium">{selectedTests.size} test(s) seleccionado(s)</span>
                  <span className="text-slate-500 ml-2">
                    para impactar en ALM
                  </span>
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
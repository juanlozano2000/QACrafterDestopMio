import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import { useState, useEffect } from 'react';
import { Toaster } from './components/ui/sonner';
import Onboarding from './components/Onboarding';
import MainLayout from './components/MainLayout';
import Dashboard from './components/Dashboard';
import TestSets from './components/TestSets';
import CreateTest from './components/CreateTest';
import RunCenter from './components/RunCenter';
import Results from './components/Results';
import Configuration from './components/Configuration';
import Help from './components/Help';
import ButtonExplorer from './components/ButtonExplorer';
import POMList from './components/POMList';
import CreatePOM from './components/CreatePOM';
import Clients from './components/Clients';
import MyTests from './components/MyTests';
import ALM from './components/ALM';
import PublishALM from './components/PublishALM';

export default function App() {
  const [isOnboarded, setIsOnboarded] = useState(false);

  useEffect(() => {
    // Check if user has completed onboarding
    const onboarded = localStorage.getItem('qa-desktop-onboarded');
    setIsOnboarded(onboarded === 'true');
  }, []);

  const handleOnboardingComplete = () => {
    localStorage.setItem('qa-desktop-onboarded', 'true');
    setIsOnboarded(true);
  };

  return (
    <BrowserRouter>
      <Toaster />
      <Routes>
        {!isOnboarded ? (
          <>
            <Route path="/onboarding" element={<Onboarding onComplete={handleOnboardingComplete} />} />
            <Route path="*" element={<Navigate to="/onboarding" replace />} />
          </>
        ) : (
          <>
            <Route path="/" element={<MainLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="tests" element={<TestSets />} />
              <Route path="tests/create" element={<CreateTest />} />
              <Route path="tests/:id/run" element={<RunCenter />} />
              <Route path="tests/:id/results" element={<Results />} />
              <Route path="my-tests" element={<MyTests />} />
              <Route path="clients" element={<Clients />} />
              <Route path="pom" element={<POMList />} />
              <Route path="pom/create" element={<CreatePOM />} />
              <Route path="pom/:id/edit" element={<CreatePOM />} />
              <Route path="button-explorer" element={<ButtonExplorer />} />
              <Route path="alm" element={<ALM />} />
              <Route path="alm/publish" element={<PublishALM />} />
              <Route path="configuration" element={<Configuration />} />
              <Route path="help" element={<Help />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </>
        )}
      </Routes>
    </BrowserRouter>
  );
}
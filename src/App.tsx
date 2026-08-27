import { Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import DashboardPage from './pages/DashboardPage';
import TrashPage from './pages/TrashPage';
import CircuitEditorPage from './pages/CircuitEditorPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/trash" element={<TrashPage />} />
      <Route path="/circuit/:circuitId" element={<CircuitEditorPage />} />
    </Routes>
  );
}
import { Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import { useAuth } from './context/AuthContext';
import AdminPanel from './pages/AdminPanel';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import ElectionsPage from './pages/ElectionsPage';
import ResultsPage from './pages/ResultsPage';
import VotePage from './pages/VotePage';

const App = () => {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route path="/auth" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <AuthPage />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/elections"
        element={
          <ProtectedRoute>
            <ElectionsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/elections/:electionId"
        element={
          <ProtectedRoute role="voter">
            <VotePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/results"
        element={
          <ProtectedRoute>
            <ResultsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin"
        element={
          <ProtectedRoute role="admin">
            <AdminPanel />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to={isAuthenticated ? '/dashboard' : '/auth'} replace />} />
    </Routes>
  );
};

export default App;

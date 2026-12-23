import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from 'react-router-dom';
import { BankAuthProvider } from './context/BankAuthContext';
import MainLayout from './layouts/MainLayout';
import ComptesPage from './pages/ComptesPage';
import Dashboard from './pages/Dashboard';
import DetailCompte from './pages/DetailCompte';
import ProfilPage from './pages/ProfilPage';
import TransactionsRoutePage from './pages/TransactionsRoutePage';
import VirementPage from './pages/VirementPage';
import './App.css';

export default function App() {
  return (
    <BankAuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="comptes" element={<ComptesPage />} />
            <Route path="comptes/:id" element={<DetailCompte />} />
            <Route path="transactions" element={<TransactionsRoutePage />} />
            <Route path="virement" element={<VirementPage />} />
            <Route path="profil" element={<ProfilPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </BankAuthProvider>
  );
}

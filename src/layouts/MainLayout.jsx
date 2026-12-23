import { NavLink, Outlet } from 'react-router-dom';
import { useBankAuth } from '../context/BankAuthContext';
import '../styles/router.css';

export default function MainLayout() {
  const { user, login, logout } = useBankAuth();

  const classeLien = ({ isActive }) =>
    isActive ? 'nav-link actif' : 'nav-link';

  return (
    <div className="app-layout">
      <aside className="app-sidebar">
        <h2>🏦 BankApp</h2>
        <p className="client-name">
          {user ? user.nom : 'Client non connecté'}
        </p>

        <nav className="app-nav">
          <NavLink to="/" end className={classeLien}>
            Dashboard
          </NavLink>
          <NavLink to="/comptes" className={classeLien}>
            Mes comptes
          </NavLink>
          <NavLink to="/transactions" className={classeLien}>
            Transactions
          </NavLink>
          <NavLink to="/virement" className={classeLien}>
            Virement
          </NavLink>
          <NavLink to="/profil" className={classeLien}>
            Mon profil
          </NavLink>
        </nav>

        <button
          type="button"
          className="btn-auth"
          onClick={user ? logout : login}
        >
          {user ? 'Se déconnecter' : 'Se connecter'}
        </button>
      </aside>

      <main className="app-contenu">
        <Outlet />
      </main>
    </div>
  );
}

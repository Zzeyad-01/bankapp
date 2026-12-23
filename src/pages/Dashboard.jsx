import { Link } from 'react-router-dom';
import AlertesBancaires from '../components/AlertesBancaires';
import ChargementComptes from '../components/ChargementComptes';
import SoldeInteractif from '../components/SoldeInteractif';
import { useBankAuth } from '../context/BankAuthContext';
import { operationsInitiales } from '../data/bankData';
import { useBankAccounts } from '../hooks/useBankAccounts';
import '../styles/dashboard.css';
import '../styles/alertes-transactions.css';

export default function Dashboard() {
  const { user } = useBankAuth();
  const { comptes, totalSolde } = useBankAccounts();

  const transactions = operationsInitiales.map((operation) => ({
    ...operation,
    type: operation.montant >= 0 ? 'Crédit' : 'Débit',
    statut: operation.statut || 'Validée',
  }));

  const depenses = transactions
    .filter((tx) => tx.montant < 0)
    .reduce((total, tx) => total + Math.abs(tx.montant), 0);

  return (
    <div>
      <header className="dashboard-header">
        <h1>Tableau de bord</h1>
        <p>Bienvenue{user ? `, ${user.nom}` : ''}</p>
      </header>

      <section className="kpi-grid">
        <div className="kpi-card">
          <h3>Solde total</h3>
          <p>{totalSolde.toLocaleString('fr-MA')} DH</p>
        </div>
        <div className="kpi-card">
          <h3>Nombre de comptes</h3>
          <p>{comptes.length}</p>
        </div>
        <div className="kpi-card">
          <h3>Dépenses</h3>
          <p>{depenses.toLocaleString('fr-MA')} DH</p>
        </div>
      </section>

      <section className="page-card">
        <SoldeInteractif solde={totalSolde} />
        <ChargementComptes />
        <p>
          <Link to="/comptes">Voir mes comptes →</Link>
        </p>
      </section>

      <AlertesBancaires
        client={user}
        estConnecte={Boolean(user)}
        chargement={false}
        comptes={comptes}
        transactions={transactions}
      />
    </div>
  );
}

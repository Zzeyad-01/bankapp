
import {
  clientFictif,
  comptesInitiaux,
  transactionsInitiales
} from '../data/bankData';

import '../styles/dashboard.css';

function Dashboard() {
  const soldeTotal = comptesInitiaux.reduce(
    (total, compte) => total + compte.solde,
    0
  );

  const depenses = transactionsInitiales
    .filter((tx) => tx.montant < 0)
    .reduce((total, tx) => total + Math.abs(tx.montant), 0);

  return (
    <div className="layout">
      <aside className="sidebar">
        <h2>BankApp</h2>
        <p className="client-name">{clientFictif.nom}</p>

        <nav className="sidebar-menu">
          <a href="#dashboard">Dashboard</a>
          <a href="#comptes">Mes comptes</a>
          <a href="#transactions">Transactions</a>
          <a href="#profil">Mon profil</a>
        </nav>
      </aside>

      <main className="contenu" id="dashboard">
        <header className="dashboard-header">
          <div>
            <h1>Tableau de bord</h1>
            <p>Bienvenue, {clientFictif.nom}</p>
          </div>
        </header>

        <section className="kpi-grid">
          <div className="kpi-card">
            <h3>Solde total</h3>
            <p>{soldeTotal.toLocaleString('fr-FR')} DH</p>
          </div>

          <div className="kpi-card">
            <h3>Nombre de comptes</h3>
            <p>{comptesInitiaux.length}</p>
          </div>

          <div className="kpi-card">
            <h3>Dépenses</h3>
            <p>{depenses.toLocaleString('fr-FR')} DH</p>
          </div>
        </section>

        <section className="transactions-section" id="transactions">
          <h2>Dernières transactions</h2>

          {transactionsInitiales.map((tx) => (
            <div className="tx-row" key={tx.id}>
              <div>
                <strong>{tx.libelle}</strong>
                <small>{tx.date}</small>
              </div>

              <div className="tx-info">
                <strong className={tx.montant >= 0 ? 'credit' : 'debit'}>
                  {tx.montant > 0 ? '+' : ''}
                  {tx.montant.toLocaleString('fr-FR')} DH
                </strong>
                <span>{tx.statut}</span>
              </div>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}

export default Dashboard;


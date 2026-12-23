import { Link } from 'react-router-dom';
import AccountCard from '../components/AccountCard';
import { useBankAccounts } from '../hooks/useBankAccounts';

export default function ComptesPage() {
  const { comptes, totalSolde } = useBankAccounts();

  return (
    <section className="page-card">
      <h1>Mes comptes</h1>
      <p>
        Solde total :{' '}
        <strong>{totalSolde.toLocaleString('fr-MA')} DH</strong>
      </p>

      <div className="grille-comptes">
        {comptes.map((compte) => (
          <div key={compte.id}>
            <AccountCard compte={compte} />
            <Link to={`/comptes/${compte.id}`}>Voir le détail →</Link>
          </div>
        ))}
      </div>
    </section>
  );
}

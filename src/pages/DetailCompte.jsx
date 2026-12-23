import { Link, useNavigate, useParams } from 'react-router-dom';
import AccountCard from '../components/AccountCard';
import { useBankAccounts } from '../hooks/useBankAccounts';

export default function DetailCompte() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { comptes } = useBankAccounts();

  const compte = comptes.find((c) => c.id === id);

  if (!compte) {
    return (
      <section className="page-card">
        <h1>Compte introuvable</h1>
        <p>Aucun compte ne correspond à l’identifiant {id}.</p>
        <Link to="/comptes">Retour à mes comptes</Link>
      </section>
    );
  }

  return (
    <section className="page-card">
      <h1>Détail du compte</h1>
      <AccountCard compte={compte} />
      <p>Type : {compte.type}</p>
      <p>Numéro : {compte.numero}</p>
      <p>Statut : {compte.statut}</p>

      <button type="button" onClick={() => navigate('/comptes')}>
        Retour aux comptes
      </button>
    </section>
  );
}

import { useNavigate } from 'react-router-dom';
import FormulaireVirement from '../components/FormulaireVirement';

export default function VirementPage() {
  const navigate = useNavigate();

  return (
    <section className="page-card">
      <h1>Effectuer un virement fictif</h1>
      <p>Le champ bénéficiaire reçoit automatiquement le focus grâce à useRef.</p>

      <FormulaireVirement />

      <button type="button" onClick={() => navigate('/transactions')}>
        Voir les transactions
      </button>
    </section>
  );
}

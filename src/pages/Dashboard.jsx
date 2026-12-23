import AccountCard from '../components/AccountCard';
import { comptesInitiaux } from '../data/bankData';
import '../styles/responsive.css';

export default function Dashboard() {
  return (
    <div className="layout">
      <aside className="sidebar">
        <h2>BankApp</h2>
      </aside>
      <main className="contenu">
        <div className="comptes-grid">
          {comptesInitiaux.map((c) => (
            <AccountCard key={c.id} compte={c} />
          ))}
        </div>
      </main>
    </div>
  );
}

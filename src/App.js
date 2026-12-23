import AlertesBancaires from './components/AlertesBancaires';
import {
  clientFictif,
  comptesInitiaux,
  transactionsInitiales,
} from './data/bankData';
import './styles/alertes-transactions.css';

export default function App() {
  return (
    <AlertesBancaires
      client={clientFictif}
      estConnecte={true}
      chargement={false}
      comptes={comptesInitiaux}
      transactions={transactionsInitiales}
    />
    <Dashboard />;
  );
}

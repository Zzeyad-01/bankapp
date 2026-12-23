import SyntheseTransactions from '../components/SyntheseTransactions';
import { useTransactions } from '../hooks/useTransactions';

export default function TransactionsRoutePage() {
  const { transactions, ajouterTransaction } = useTransactions();

  return (
    <SyntheseTransactions
      transactions={transactions}
      ajouterTransaction={ajouterTransaction}
    />
  );
}

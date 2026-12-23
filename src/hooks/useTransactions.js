import { useCallback, useState } from 'react';
import { operationsInitiales } from '../data/bankData';

const transactionsInitiales = operationsInitiales.map((operation) => ({
  ...operation,
  type: operation.montant >= 0 ? 'Crédit' : 'Débit',
  statut: operation.statut || 'Validée',
}));

export function useTransactions() {
  const [transactions, setTransactions] = useState(transactionsInitiales);

  const ajouterTransaction = useCallback((libelle, montant) => {
    const valeur = Number(montant);

    if (!libelle.trim() || Number.isNaN(valeur) || valeur === 0) {
      return false;
    }

    const nouvelleTransaction = {
      id: Date.now(),
      libelle: libelle.trim(),
      date: new Date().toISOString().slice(0, 10),
      montant: valeur,
      type: valeur >= 0 ? 'Crédit' : 'Débit',
      statut: 'Validée',
    };

    setTransactions((prev) => [nouvelleTransaction, ...prev]);
    return true;
  }, []);

  return { transactions, ajouterTransaction };
}

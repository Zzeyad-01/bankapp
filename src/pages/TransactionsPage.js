
import { useState } from 'react';
import { operationsInitiales } from '../data/bankData';

const transactionsInitiales = operationsInitiales.map((operation) => ({
  ...operation,
  type: operation.montant >= 0 ? 'Crédit' : 'Débit',
  statut: operation.statut || 'Validée',
}));

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState(transactionsInitiales);
  const [recherche, setRecherche] = useState('');
  const [libelle, setLibelle] = useState('');
  const [montant, setMontant] = useState('');

  const transactionsFiltrees = transactions.filter((t) =>
    t.libelle.toLowerCase().includes(recherche.toLowerCase())
  );

  function ajouterTransaction(e) {
    e.preventDefault();

    if (!libelle.trim() || montant === '') {
      return;
    }

    const nouvelleTransaction = {
      id: Date.now(),
      libelle: libelle,
      date: new Date().toISOString().slice(0, 10),
      montant: Number(montant),
      type: Number(montant) >= 0 ? 'Crédit' : 'Débit',
      statut: 'Validée'
    };

    setTransactions((prev) => [nouvelleTransaction, ...prev]);

    setLibelle('');
    setMontant('');
  }

  return (
    <div>
      <h2>Liste des transactions</h2>

      <input
        type="text"
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
        placeholder="Rechercher par libellé..."
      />

      <h3>Ajouter une transaction</h3>

      <form onSubmit={ajouterTransaction}>
        <input
          type="text"
          value={libelle}
          onChange={(e) => setLibelle(e.target.value)}
          placeholder="Libellé"
        />

        <input
          type="number"
          value={montant}
          onChange={(e) => setMontant(e.target.value)}
          placeholder="Montant (DH)"
        />

        <button type="submit">Ajouter</button>
      </form>

      <h3>Transactions ({transactionsFiltrees.length})</h3>

      {transactionsFiltrees.length === 0 ? (
        <p>Aucune transaction trouvée.</p>
      ) : (
        transactionsFiltrees.map((t) => (
          <div key={t.id}>
            <strong>{t.libelle}</strong>
            <p>{t.date}</p>
            <p>
              {t.montant >= 0 ? '+' : ''}
              {t.montant} DH
            </p>
            <p>{t.type} - {t.statut}</p>
          </div>
        ))
      )}
    </div>
  );
}

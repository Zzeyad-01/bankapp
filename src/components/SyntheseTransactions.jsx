import { useCallback, useMemo, useState } from 'react';
import TransactionItem from './TransactionItem';

export default function SyntheseTransactions({ transactions, ajouterTransaction }) {
  const [recherche, setRecherche] = useState('');
  const [filtreType, setFiltreType] = useState('Tous');
  const [transactionSelectionnee, setTransactionSelectionnee] = useState(null);
  const [libelle, setLibelle] = useState('');
  const [montant, setMontant] = useState('');

  const transactionsFiltrees = useMemo(() => {
    return transactions.filter((tx) => {
      const correspondRecherche = tx.libelle
        .toLowerCase()
        .includes(recherche.toLowerCase());

      const correspondType =
        filtreType === 'Tous' ||
        (filtreType === 'Crédit' && tx.montant >= 0) ||
        (filtreType === 'Débit' && tx.montant < 0);

      return correspondRecherche && correspondType;
    });
  }, [transactions, recherche, filtreType]);

  const total = useMemo(
    () => transactionsFiltrees.reduce((somme, tx) => somme + tx.montant, 0),
    [transactionsFiltrees]
  );

  const handleSelect = useCallback((tx) => {
    setTransactionSelectionnee(tx);
  }, []);

  function handleAjouter(e) {
    e.preventDefault();

    if (ajouterTransaction(libelle, montant)) {
      setLibelle('');
      setMontant('');
    }
  }

  return (
    <section className="page-card">
      <h1>Transactions</h1>
      <p>Recherche, filtre par type et total calculés avec useMemo.</p>

      <div className="filtres-transactions">
        <input
          type="text"
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
          placeholder="Rechercher par libellé..."
        />

        {['Tous', 'Crédit', 'Débit'].map((type) => (
          <button
            key={type}
            type="button"
            className={filtreType === type ? 'filtre actif' : 'filtre'}
            onClick={() => setFiltreType(type)}
          >
            {type}
          </button>
        ))}
      </div>

      <div className="synthese-total">
        <span>{transactionsFiltrees.length} transaction(s)</span>
        <strong className={total >= 0 ? 'montant-credit' : 'montant-debit'}>
          Total : {total >= 0 ? '+' : ''}
          {total.toLocaleString('fr-MA')} DH
        </strong>
      </div>

      {transactionSelectionnee && (
        <p className="selection-info">
          Sélection : {transactionSelectionnee.libelle} —{' '}
          {transactionSelectionnee.montant.toLocaleString('fr-MA')} DH —{' '}
          {transactionSelectionnee.statut}
        </p>
      )}

      {transactionsFiltrees.length === 0 ? (
        <p>Aucune transaction trouvée.</p>
      ) : (
        <div className="liste-transactions">
          {transactionsFiltrees.map((tx) => (
            <div
              key={tx.id}
              role="button"
              tabIndex="0"
              onClick={() => handleSelect(tx)}
              onKeyDown={(e) => e.key === 'Enter' && handleSelect(tx)}
            >
              <TransactionItem tx={tx} />
            </div>
          ))}
        </div>
      )}

      <h2>Ajouter une transaction fictive</h2>
      <form className="form-simple" onSubmit={handleAjouter}>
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
          placeholder="Montant : positif = crédit, négatif = débit"
        />
        <button type="submit">Ajouter</button>
      </form>
    </section>
  );
}

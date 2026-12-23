import { useState } from 'react';
import TransactionItem from './TransactionItem';

export default function AlertesBancaires({
  client,
  estConnecte,
  chargement,
  comptes = [],
  transactions = [],
}) {
  const [virementVisible, setVirementVisible] = useState(false);

  // Cas 5 : chargement
  if (chargement) {
    return <p className="message-info">Chargement de vos comptes...</p>;
  }

  // Cas 7 : dashboard visible uniquement si le client est connecté
  if (!estConnecte) {
    return (
      <p className="message-alerte">
        Veuillez vous connecter pour accéder à votre espace bancaire.
      </p>
    );
  }

  // Cas 4 : liste vide
  if (comptes.length === 0) {
    return <p className="message-info">Aucun compte associé à ce profil.</p>;
  }

  const compteEnAlerte = comptes.find((compte) => compte.solde < 0);

  return (
    <section className="dashboard-bancaire">
      {/* Cas 1 : message de bienvenue personnalisé */}
      <h2>
        {client?.nom
          ? `Bienvenue, ${client.nom} 👋`
          : 'Bienvenue dans votre espace bancaire 👋'}
      </h2>

      {/* Cas 2 : alerte solde insuffisant, affichée seulement si elle existe */}
      {compteEnAlerte && (
        <p className="message-alerte">
          ⚠️ Alerte : solde insuffisant sur {compteEnAlerte.nom} (
          {compteEnAlerte.solde.toLocaleString('fr-MA')} DH).
        </p>
      )}

      <h3>Mes comptes</h3>
      <div className="liste-comptes">
        {comptes.map((compte) => {
          // Cas 3 : badge selon le statut du compte
          const classeBadge =
            compte.statut === 'Actif' ? 'badge-ok' : 'badge-err';

          return (
            <article className="compte-card" key={compte.id}>
              <div>
                <strong>{compte.nom}</strong>
                <small>{compte.numero}</small>
              </div>

              <div className="compte-solde-zone">
                <strong
                  className={
                    compte.solde < 0 ? 'montant-debit' : 'montant-credit'
                  }
                >
                  {compte.solde.toLocaleString('fr-MA')} DH
                </strong>
                <span className={`badge ${classeBadge}`}>{compte.statut}</span>
              </div>

              {/* Ternaire : deux messages possibles */}
              <p>
                {compte.solde < 0
                  ? 'Solde insuffisant'
                  : 'Solde positif'}
              </p>
            </article>
          );
        })}
      </div>

      {/* Cas 6 : formulaire de virement masqué / affiché */}
      <button
        type="button"
        className="btn-virement"
        onClick={() => setVirementVisible((visible) => !visible)}
      >
        {virementVisible ? 'Masquer le virement' : 'Effectuer un virement'}
      </button>

      {virementVisible && (
        <form
          className="form-virement"
          onSubmit={(e) => e.preventDefault()}
        >
          <label>
            Bénéficiaire
            <input type="text" placeholder="Nom du bénéficiaire" />
          </label>

          <label>
            Montant (DH)
            <input type="number" min="1" placeholder="Ex : 500" />
          </label>

          <button type="submit">Valider le virement fictif</button>
        </form>
      )}

      <h3>Dernières transactions</h3>

      {/* Cas 4 aussi pour les transactions : liste vide */}
      {transactions.length === 0 ? (
        <p className="message-info">Aucune transaction pour le moment.</p>
      ) : (
        <div className="liste-transactions">
          {transactions.map((tx) => (
            <TransactionItem key={tx.id} tx={tx} />
          ))}
        </div>
      )}
    </section>
  );
}

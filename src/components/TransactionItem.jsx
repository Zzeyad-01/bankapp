export default function TransactionItem({ tx }) {
  const estCredit = tx.montant >= 0;

  const classeStatut =
    tx.statut === 'Validée'
      ? 'badge-ok'
      : tx.statut === 'En attente'
        ? 'badge-wait'
        : 'badge-err';

  return (
    <div className={`tx-row ${estCredit ? 'tx-credit' : 'tx-debit'}`}>
      <div>
        <strong>{tx.libelle}</strong>
        <small className="tx-date">{tx.date}</small>
        <small className="tx-type">{estCredit ? 'Crédit' : 'Débit'}</small>
      </div>

      <div className="tx-montant-zone">
        <strong className={estCredit ? 'montant-credit' : 'montant-debit'}>
          {estCredit ? '+' : ''}
          {tx.montant.toLocaleString('fr-MA')} DH
        </strong>
        <div>
          <span className={`badge ${classeStatut}`}>{tx.statut}</span>
        </div>
      </div>
    </div>
  );
}

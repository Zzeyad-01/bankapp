import Card from './Card';
import Badge from './Badge';

export default function AccountCard({ compte }) {
  const variant = compte.statut === 'Actif' ? 'success' : 'danger';
  return (
    <Card titre={compte.nom}>
      <p>{compte.numero}</p>
      <p>{compte.solde} DH</p>
      <Badge label={compte.statut} variant={variant} />
    </Card>
  );
}

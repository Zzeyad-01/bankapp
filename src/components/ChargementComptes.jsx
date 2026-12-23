
import { useEffect, useState } from 'react';
import { comptesInitiaux } from '../data/bankData';

export default function ChargementComptes() {
  const [comptes, setComptes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  function chargerComptes() {
    setLoading(true);
    setError('');

    setTimeout(() => {
      setComptes(comptesInitiaux);
      setLoading(false);
    }, 1000);
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setComptes(comptesInitiaux);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  function testerErreur() {
    setLoading(false);
    setError('Serveur indisponible');
  }

  if (loading) {
    return <p>Chargement des comptes en cours...</p>;
  }

  return (
    <div>
      {error ? (
        <p>{error}</p>
      ) : (
        <p>{comptes.length} comptes chargés avec succès.</p>
      )}

      <button onClick={chargerComptes}>Recharger</button>
      <button onClick={testerErreur}>Tester erreur</button>
    </div>
  );
}

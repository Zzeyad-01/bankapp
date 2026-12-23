
import { useState } from 'react';

export default function SoldeInteractif({ solde }) {
  const [visible, setVisible] = useState(true);
  const [carteActive, setCarteActive] = useState(true);

  return (
    <div>
      <h3>Solde : {visible ? `${solde} DH` : '•••••• DH'}</h3>

      <button onClick={() => setVisible((v) => !v)}>
        {visible ? 'Masquer le solde' : 'Afficher le solde'}
      </button>

      <p>Carte bancaire : {carteActive ? 'Activée' : 'Désactivée'}</p>

      <button onClick={() => setCarteActive((a) => !a)}>
        {carteActive ? 'Bloquer la carte' : 'Activer la carte'}
      </button>
    </div>
  );
}

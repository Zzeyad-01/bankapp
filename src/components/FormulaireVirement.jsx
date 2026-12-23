
import { useEffect, useRef, useState } from 'react';

export default function FormulaireVirement() {
  const beneficiaireRef = useRef(null);
  const [montant, setMontant] = useState('');

  useEffect(() => {
    beneficiaireRef.current?.focus();
  }, []);

  function handleReset() {
    if (beneficiaireRef.current) {
      beneficiaireRef.current.value = '';
      beneficiaireRef.current.focus();
    }

    setMontant('');
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        alert(`Virement simulé : ${montant} DH`);
      }}
    >
      <input
        ref={beneficiaireRef}
        placeholder="Nom du bénéficiaire"
      />

      <input
        type="number"
        value={montant}
        onChange={(e) => setMontant(e.target.value)}
        placeholder="Montant (DH)"
      />

      <button type="submit">Simuler le virement</button>
      <button type="button" onClick={handleReset}>
        Réinitialiser
      </button>
    </form>
  );
}

import { useMemo, useState } from 'react';
import { comptesInitiaux } from '../data/bankData';

export function useBankAccounts() {
  const [comptes] = useState(comptesInitiaux);

  const totalSolde = useMemo(
    () => comptes.reduce((total, compte) => total + compte.solde, 0),
    [comptes]
  );

  return { comptes, totalSolde };
}

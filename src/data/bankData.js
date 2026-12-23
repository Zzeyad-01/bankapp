export const clientFictif = {
  id: 'CLI-101',
  nom: 'Amina Benali',
  email: 'amina.benali@exemple.ma',
  agence: 'ISTA Benguerir Centre',
};

export const comptesInitiaux = [
  {
    id: 'CPT-01',
    nom: 'Compte Courant',
    numero: 'MA64 0111 0000 0011 2345 6789 01',
    solde: 12450.75,
    type: 'Courant',
    statut: 'Actif',
  },
  {
    id: 'CPT-02',
    nom: "Compte d'Epargne",
    numero: 'MA64 0111 0000 0022 3456 7890 12',
    solde: 38900,
    type: 'Epargne',
    statut: 'Actif',
  },
  {
    id: 'CPT-03',
    nom: 'Compte Professionnel',
    numero: 'MA64 0111 0000 0033 4567 8901 23',
    solde: 5120.4,
    type: 'Professionnel',
    statut: 'Bloque',
  },
  {
    id: 'CPT-04',
    nom: 'Compte Jeune',
    numero: 'MA64 0111 0000 0044 5678 9012 34',
    solde: 3200,
    type: 'Jeune',
    statut: 'Actif',
  },
];

export const operationsInitiales = [
  {
    id: 'OP-001',
    date: '2026-06-28',
    libelle: 'Salaire mensuel',
    montant: 8500,
    type: 'credit',
    compteId: 'CPT-01',
  },
  {
    id: 'OP-002',
    date: '2026-06-27',
    libelle: 'Paiement carte - Supermarche',
    montant: -642.3,
    type: 'debit',
    compteId: 'CPT-01',
  },
  {
    id: 'OP-003',
    date: '2026-06-25',
    libelle: 'Virement vers epargne',
    montant: -2000,
    type: 'debit',
    compteId: 'CPT-01',
  },
  {
    id: 'OP-004',
    date: '2026-06-25',
    libelle: 'Virement recu du compte courant',
    montant: 2000,
    type: 'credit',
    compteId: 'CPT-02',
  },
  {
    id: 'OP-005',
    date: '2026-06-20',
    libelle: 'Facture internet',
    montant: -349,
    type: 'debit',
    compteId: 'CPT-01',
  },
  {
    id: 'OP-006',
    date: '2026-06-15',
    libelle: 'Retrait DAB Benguerir',
    montant: -1000,
    type: 'debit',
    compteId: 'CPT-03',
  },
];

export const beneficiairesInitiaux = [
  {
    id: 'BEN-01',
    nom: 'Youssef El Amrani',
    rib: 'MA64 0111 0000 0099 8765 4321 09',
  },
  {
    id: 'BEN-02',
    nom: 'Sara Bennis',
    rib: 'MA64 0111 0000 0088 7654 3210 98',
  },
];

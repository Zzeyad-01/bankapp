import { useBankAuth } from '../context/BankAuthContext';

export default function ProfilPage() {
  const { user, login, logout } = useBankAuth();

  if (!user) {
    return (
      <section className="page-card">
        <h1>Mon profil</h1>
        <p>Vous êtes déconnecté.</p>
        <button type="button" onClick={login}>
          Se connecter
        </button>
      </section>
    );
  }

  return (
    <section className="page-card">
      <h1>Mon profil</h1>
      <p><strong>Nom :</strong> {user.nom}</p>
      <p><strong>Email :</strong> {user.email}</p>
      <p><strong>Agence :</strong> {user.agence}</p>
      <p><strong>Identifiant client :</strong> {user.id}</p>

      <button type="button" onClick={logout}>
        Se déconnecter
      </button>
    </section>
  );
}

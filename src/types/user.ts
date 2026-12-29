export interface User {
  id: string;
  name: string;
  email: string;
  /** Jamais le mot de passe en clair. */
  passwordHash: string;
  salt: string;
}

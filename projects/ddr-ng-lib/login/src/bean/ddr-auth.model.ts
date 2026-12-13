export interface DdrAuth {
  username: string;
  password: string;
  /** Valor del checkbox "Recuérdame"; solo se envía con showRememberMe */
  remember?: boolean;
}

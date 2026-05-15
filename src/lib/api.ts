/**
 * FraudShield Santé — Service API
 * 
 * Ce fichier centralise tous les appels vers le backend FastAPI.
 * Remplacer BASE_URL par l'URL de votre API déployée.
 */

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

// Helper générique
async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

  const res = await fetch(`${BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...options,
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: "Erreur réseau" }));
    throw new Error(error.message || `Erreur ${res.status}`);
  }

  return res.json();
}

// ─── Auth ────────────────────────────────────────────────────────────
export const auth = {
  /** POST /auth/login — Retourne { access_token, token_type, user } */
  login: (email: string, password: string) =>
    apiFetch<{ access_token: string; token_type: string; user: User }>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),

  /** POST /auth/logout */
  logout: () => apiFetch("/auth/logout", { method: "POST" }),

  /** GET /auth/me */
  me: () => apiFetch<User>("/auth/me"),
};

// ─── Dashboard ───────────────────────────────────────────────────────
export const dashboard = {
  /** GET /dashboard/stats — KPIs globaux */
  getStats: () => apiFetch<DashboardStats>("/dashboard/stats"),

  /** GET /dashboard/alertes-trend — Données pour le graphique */
  getAlertesTrend: () => apiFetch<AlerteTrendPoint[]>("/dashboard/alertes-trend"),

  /** GET /dashboard/fraude-types — Répartition par type */
  getFraudeTypes: () => apiFetch<FraudeType[]>("/dashboard/fraude-types"),
};

// ─── Alertes ─────────────────────────────────────────────────────────
export const alertes = {
  /** GET /alertes?statut=&risque=&page=&limit= */
  list: (params?: { statut?: string; risque?: string; page?: number; limit?: number }) => {
    const query = new URLSearchParams(params as any).toString();
    return apiFetch<PaginatedResponse<Alerte>>(`/alertes${query ? `?${query}` : ""}`);
  },

  /** GET /alertes/:id */
  get: (id: string) => apiFetch<Alerte>(`/alertes/${id}`),

  /** PATCH /alertes/:id/statut */
  updateStatut: (id: string, statut: string) =>
    apiFetch<Alerte>(`/alertes/${id}/statut`, {
      method: "PATCH",
      body: JSON.stringify({ statut }),
    }),
};

// ─── Analyses ────────────────────────────────────────────────────────
export const analyses = {
  /** GET /analyses/modeles — Liste des modèles actifs */
  getModeles: () => apiFetch<ModeleIA[]>("/analyses/modeles"),

  /** POST /analyses/run — Lancer une analyse manuelle */
  run: (dossierId: string) =>
    apiFetch<{ job_id: string; statut: string }>("/analyses/run", {
      method: "POST",
      body: JSON.stringify({ dossier_id: dossierId }),
    }),
};

// ─── Investigations ───────────────────────────────────────────────────
export const investigations = {
  /** GET /investigations */
  list: () => apiFetch<Investigation[]>("/investigations"),

  /** POST /investigations */
  create: (data: Partial<Investigation>) =>
    apiFetch<Investigation>("/investigations", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  /** PATCH /investigations/:id */
  update: (id: string, data: Partial<Investigation>) =>
    apiFetch<Investigation>(`/investigations/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),
};

// ─── Rapports ────────────────────────────────────────────────────────
export const rapports = {
  /** GET /rapports */
  list: () => apiFetch<Rapport[]>("/rapports"),

  /** POST /rapports/generate */
  generate: (type: "mensuel" | "trimestriel" | "audit", format: "pdf" | "csv" | "excel") =>
    apiFetch<{ rapport_id: string; statut: string }>("/rapports/generate", {
      method: "POST",
      body: JSON.stringify({ type, format }),
    }),

  /** GET /rapports/:id/download — Retourne une URL de téléchargement */
  getDownloadUrl: (id: string) => apiFetch<{ url: string }>(`/rapports/${id}/download`),
};

// ─── Types ───────────────────────────────────────────────────────────
export interface User {
  id: string;
  nom: string;
  email: string;
  role: "administrateur" | "superviseur" | "analyste";
}

export interface DashboardStats {
  demandes_analysees: number;
  alertes_detectees: number;
  cas_suspects: number;
  taux_fraude: number;
  variation_demandes: number;
  variation_alertes: number;
  variation_suspects: number;
  variation_taux: number;
}

export interface AlerteTrendPoint {
  mois: string;
  alertes: number;
  resolues: number;
}

export interface FraudeType {
  name: string;
  value: number;
  color: string;
}

export interface Alerte {
  id: string;
  type: string;
  assure: string;
  etablissement: string;
  montant: number;
  risque: "Élevé" | "Moyen" | "Faible";
  date: string;
  statut: "En cours" | "À vérifier" | "Résolu";
  score: number;
}

export interface ModeleIA {
  id: string;
  nom: string;
  type: string;
  dossiers_traites: number;
  alertes_generees: number;
  precision: number;
  statut: "Actif" | "Inactif" | "Entraînement";
}

export interface Investigation {
  id: string;
  titre: string;
  priority: string;
  assigne: string;
  ouvert: string;
  mise_a_jour: string;
  statut: string;
  cas_lies: number;
  montant_total: string;
  description: string;
}

export interface Rapport {
  id: string;
  titre: string;
  type: string;
  date: string;
  taille: string;
  format: string;
  statut: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  pages: number;
}

"use client";
import Topbar from "@/components/layout/Topbar";
import { useState } from "react";
import { AlertTriangle, Filter, Download, Eye, CheckCircle, Clock, XCircle } from "lucide-react";

const alertes = [
  { id: "A-2024-0125", type: "Surfacturation", assure: "Moussa Diallo", etablissement: "Clinique Pasteur", montant: "2 400 000 FCFA", risque: "Élevé", date: "18/05/2026", statut: "En cours", score: 94 },
  { id: "A-2024-0124", type: "Service non fourni", assure: "Fatou Ndiaye", etablissement: "CHU de Dakar", montant: "850 000 FCFA", risque: "Élevé", date: "18/05/2026", statut: "En cours", score: 88 },
  { id: "A-2024-0123", type: "Double facturation", assure: "Ibrahima Sow", etablissement: "Polyclinique El Hadj", montant: "320 000 FCFA", risque: "Moyen", date: "17/05/2026", statut: "À vérifier", score: 61 },
  { id: "A-2024-0122", type: "Usurpation identité", assure: "Aminata Camara", etablissement: "Centre Médical Yoff", montant: "1 100 000 FCFA", risque: "Élevé", date: "17/05/2026", statut: "En cours", score: 97 },
  { id: "A-2024-0121", type: "Surfacturation", assure: "Oumar Ba", etablissement: "Clinique du Plateau", montant: "150 000 FCFA", risque: "Faible", date: "16/05/2026", statut: "Résolu", score: 28 },
  { id: "A-2024-0120", type: "Fréquence anormale", assure: "Rokhaya Thiam", etablissement: "Hôpital Principal", montant: "560 000 FCFA", risque: "Moyen", date: "15/05/2026", statut: "À vérifier", score: 55 },
  { id: "A-2024-0119", type: "Acte incohérent", assure: "Cheikh Mbaye", etablissement: "Cabinet Dr Sall", montant: "95 000 FCFA", risque: "Faible", date: "14/05/2026", statut: "Résolu", score: 22 },
  { id: "A-2024-0118", type: "Double facturation", assure: "Mame Diarra Fall", etablissement: "Clinique Matlaboul", montant: "430 000 FCFA", risque: "Moyen", date: "13/05/2026", statut: "En cours", score: 67 },
];

const RisqueBadge = ({ risque }: { risque: string }) => {
  const map: Record<string, string> = { "Élevé": "badge-danger", "Moyen": "badge-warning", "Faible": "badge-success" };
  return <span className={map[risque]} style={{ fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 20, display: "inline-block" }}>{risque}</span>;
};

const StatutBadge = ({ statut }: { statut: string }) => {
  const map: Record<string, { cls: string; icon: any }> = {
    "En cours": { cls: "badge-warning", icon: Clock },
    "À vérifier": { cls: "badge-info", icon: Eye },
    "Résolu": { cls: "badge-success", icon: CheckCircle },
  };
  const { cls, icon: Icon } = map[statut] || { cls: "badge-info", icon: Clock };
  return (
    <span className={cls} style={{ fontSize: 11, fontWeight: 500, padding: "2px 8px", borderRadius: 20, display: "inline-flex", alignItems: "center", gap: 4 }}>
      <Icon size={10} />
      {statut}
    </span>
  );
};

const ScoreBar = ({ score }: { score: number }) => {
  const color = score >= 80 ? "var(--danger)" : score >= 50 ? "var(--warning)" : "var(--accent)";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <div style={{ flex: 1, height: 4, background: "rgba(255,255,255,0.06)", borderRadius: 2 }}>
        <div style={{ height: 4, width: `${score}%`, background: color, borderRadius: 2 }} />
      </div>
      <span className="font-mono" style={{ fontSize: 11, color, width: 28, textAlign: "right" }}>{score}</span>
    </div>
  );
};

export default function AlertesPage() {
  const [filtre, setFiltre] = useState("Tous");
  const filtres = ["Tous", "En cours", "À vérifier", "Résolu"];

  const filtered = filtre === "Tous" ? alertes : alertes.filter((a) => a.statut === filtre);

  return (
    <div>
      <Topbar title="Alertes de fraude" subtitle={`${alertes.length} alertes détectées — ${alertes.filter(a => a.statut === "En cours").length} en cours`} />
      <div style={{ padding: 24 }}>
        {/* Summary strip */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 24 }}>
          {[
            { label: "Total alertes", val: 1245, color: "var(--text-primary)", icon: AlertTriangle },
            { label: "En cours", val: 312, color: "var(--warning)", icon: Clock },
            { label: "À vérifier", val: 198, color: "var(--info)", icon: Eye },
            { label: "Résolues", val: 735, color: "var(--accent)", icon: CheckCircle },
          ].map((s) => (
            <div key={s.label} className="card" style={{ padding: "14px 18px", display: "flex", alignItems: "center", gap: 12 }}>
              <s.icon size={18} color={s.color} />
              <div>
                <div className="font-display" style={{ fontSize: 20, fontWeight: 700, color: s.color }}>{s.val}</div>
                <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Filters + actions */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div style={{ display: "flex", gap: 6 }}>
            {filtres.map((f) => (
              <button
                key={f}
                onClick={() => setFiltre(f)}
                style={{
                  padding: "6px 14px",
                  borderRadius: 7,
                  fontSize: 12,
                  fontWeight: 500,
                  border: "1px solid",
                  cursor: "pointer",
                  transition: "all 0.15s",
                  background: filtre === f ? "var(--accent-dim)" : "rgba(255,255,255,0.03)",
                  color: filtre === f ? "var(--accent)" : "var(--text-muted)",
                  borderColor: filtre === f ? "var(--border-accent)" : "var(--border)",
                }}
              >
                {f}
              </button>
            ))}
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button className="btn-ghost" style={{ fontSize: 12 }}>
              <Filter size={13} /> Filtres avancés
            </button>
            <button className="btn-primary" style={{ fontSize: 12 }}>
              <Download size={13} /> Exporter
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="card" style={{ overflow: "hidden" }}>
          <table>
            <thead>
              <tr>
                <th>ID Alerte</th>
                <th>Type</th>
                <th>Assuré</th>
                <th>Établissement</th>
                <th>Montant</th>
                <th>Score IA</th>
                <th>Risque</th>
                <th>Date</th>
                <th>Statut</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((a) => (
                <tr key={a.id}>
                  <td><span className="font-mono" style={{ fontSize: 12, color: "var(--accent)" }}>{a.id}</span></td>
                  <td style={{ color: "var(--text-primary)", fontSize: 13 }}>{a.type}</td>
                  <td style={{ fontSize: 13 }}>{a.assure}</td>
                  <td style={{ color: "var(--text-secondary)", fontSize: 12 }}>{a.etablissement}</td>
                  <td><span className="font-mono" style={{ fontSize: 12, color: "var(--text-primary)" }}>{a.montant}</span></td>
                  <td style={{ minWidth: 120 }}><ScoreBar score={a.score} /></td>
                  <td><RisqueBadge risque={a.risque} /></td>
                  <td style={{ color: "var(--text-muted)", fontSize: 12 }}>{a.date}</td>
                  <td><StatutBadge statut={a.statut} /></td>
                  <td>
                    <button className="btn-ghost" style={{ fontSize: 11, padding: "4px 10px" }}>
                      <Eye size={12} /> Voir
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

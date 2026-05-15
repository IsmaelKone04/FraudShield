"use client";
import Topbar from "@/components/layout/Topbar";
import { useState } from "react";
import { Search, Plus, ChevronDown, ChevronRight, FileText, User, Building2, Calendar, AlertTriangle } from "lucide-react";

const investigations = [
  {
    id: "INV-2026-001",
    titre: "Réseau de surfacturation — Cliniques du Nord",
    priority: "Critique",
    assigne: "Agent Sall",
    ouvert: "10/05/2026",
    mise_a_jour: "18/05/2026",
    statut: "En cours",
    cas_lies: 8,
    montant_total: "12 400 000 FCFA",
    description: "Schéma de surfacturation détecté impliquant 3 cliniques. Montants facturés systématiquement supérieurs aux tarifs conventionnels.",
  },
  {
    id: "INV-2026-002",
    titre: "Usurpation d'identité — Série de remboursements fictifs",
    priority: "Élevée",
    assigne: "Agent Diop",
    ouvert: "05/05/2026",
    mise_a_jour: "17/05/2026",
    statut: "En cours",
    cas_lies: 5,
    montant_total: "5 800 000 FCFA",
    description: "Plusieurs demandes de remboursement soumises avec des informations d'identité falsifiées.",
  },
  {
    id: "INV-2026-003",
    titre: "Services de radiologie — Actes non réalisés",
    priority: "Moyenne",
    assigne: "Agent Niang",
    ouvert: "01/05/2026",
    mise_a_jour: "15/05/2026",
    statut: "À vérifier",
    cas_lies: 12,
    montant_total: "3 200 000 FCFA",
    description: "Facturation d'examens radiologiques pour des patients n'ayant pas consulté les établissements concernés.",
  },
  {
    id: "INV-2026-004",
    titre: "Doublons de remboursement — Médicaments",
    priority: "Faible",
    assigne: "Agent Ba",
    ouvert: "28/04/2026",
    mise_a_jour: "10/05/2026",
    statut: "Résolu",
    cas_lies: 3,
    montant_total: "450 000 FCFA",
    description: "Soumission multiple de la même ordonnance pour remboursement auprès de différentes mutuelles.",
  },
];

const PriorityBadge = ({ p }: { p: string }) => {
  const map: Record<string, string> = { "Critique": "badge-danger", "Élevée": "badge-warning", "Moyenne": "badge-info", "Faible": "badge-success" };
  return <span className={map[p]} style={{ fontSize: 11, fontWeight: 700, padding: "2px 9px", borderRadius: 20 }}>{p}</span>;
};

export default function InvestigationsPage() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div>
      <Topbar title="Investigations" subtitle="Gestion des enquêtes de fraude" />
      <div style={{ padding: 24 }}>
        {/* Toolbar */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <div style={{ position: "relative" }}>
            <Search size={14} color="var(--text-muted)" style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)" }} />
            <input className="input" placeholder="Rechercher une investigation..." style={{ width: 280, paddingLeft: 32 }} />
          </div>
          <button className="btn-primary">
            <Plus size={14} /> Nouvelle investigation
          </button>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 24 }}>
          {[
            { label: "Total", val: investigations.length, color: "var(--text-primary)" },
            { label: "En cours", val: investigations.filter(i => i.statut === "En cours").length, color: "var(--warning)" },
            { label: "À vérifier", val: investigations.filter(i => i.statut === "À vérifier").length, color: "var(--info)" },
            { label: "Résolues", val: investigations.filter(i => i.statut === "Résolu").length, color: "var(--accent)" },
          ].map((s) => (
            <div key={s.label} className="card" style={{ padding: "14px 18px" }}>
              <div className="font-display" style={{ fontSize: 24, fontWeight: 800, color: s.color }}>{s.val}</div>
              <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {investigations.map((inv) => (
            <div
              key={inv.id}
              className="card"
              style={{ overflow: "hidden", cursor: "pointer" }}
              onClick={() => setExpanded(expanded === inv.id ? null : inv.id)}
            >
              <div style={{ padding: "16px 20px", display: "flex", alignItems: "center", gap: 16 }}>
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    background: "var(--accent-dim)",
                    border: "1px solid var(--border-accent)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Search size={17} color="var(--accent)" />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                    <span className="font-mono" style={{ fontSize: 11, color: "var(--accent)" }}>{inv.id}</span>
                    <PriorityBadge p={inv.priority} />
                  </div>
                  <div style={{ fontWeight: 600, fontSize: 14, color: "var(--text-primary)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {inv.titre}
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 20, flexShrink: 0 }}>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: "var(--text-primary)", fontFamily: "JetBrains Mono, monospace" }}>{inv.montant_total}</div>
                    <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{inv.cas_lies} cas liés</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{inv.assigne}</div>
                    <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{inv.mise_a_jour}</div>
                  </div>
                  {expanded === inv.id ? <ChevronDown size={16} color="var(--text-muted)" /> : <ChevronRight size={16} color="var(--text-muted)" />}
                </div>
              </div>

              {expanded === inv.id && (
                <div style={{ padding: "0 20px 20px", borderTop: "1px solid var(--border)" }}>
                  <p style={{ fontSize: 13, color: "var(--text-secondary)", margin: "16px 0" }}>{inv.description}</p>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
                    {[
                      { icon: User, label: "Assigné à", val: inv.assigne },
                      { icon: Calendar, label: "Ouvert le", val: inv.ouvert },
                      { icon: AlertTriangle, label: "Cas liés", val: `${inv.cas_lies} alertes` },
                      { icon: FileText, label: "Montant total", val: inv.montant_total },
                    ].map((d) => (
                      <div key={d.label} style={{ background: "rgba(255,255,255,0.03)", borderRadius: 8, padding: "12px 14px", display: "flex", gap: 10, alignItems: "center" }}>
                        <d.icon size={14} color="var(--text-muted)" />
                        <div>
                          <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{d.label}</div>
                          <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text-primary)" }}>{d.val}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
                    <button className="btn-primary" style={{ fontSize: 12 }}>Ouvrir le dossier complet</button>
                    <button className="btn-ghost" style={{ fontSize: 12 }}>Ajouter une note</button>
                    <button className="btn-ghost" style={{ fontSize: 12 }}>Clore l&apos;investigation</button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

"use client";
import Topbar from "@/components/layout/Topbar";
import { Download, FileText, FilePlus, Calendar } from "lucide-react";

const rapports = [
  { id: "RPT-001", titre: "Rapport mensuel — Mai 2026", type: "Mensuel", date: "15/05/2026", taille: "2.4 MB", format: "PDF", statut: "Prêt" },
  { id: "RPT-002", titre: "Analyse des fraudes Q1 2026", type: "Trimestriel", date: "01/04/2026", taille: "5.1 MB", format: "PDF", statut: "Prêt" },
  { id: "RPT-003", titre: "Export données alertes — Avril", type: "Export", date: "30/04/2026", taille: "840 KB", format: "CSV", statut: "Prêt" },
  { id: "RPT-004", titre: "Journal des activités — Semaine 19", type: "Audit", date: "12/05/2026", taille: "320 KB", format: "Excel", statut: "Prêt" },
  { id: "RPT-005", titre: "Rapport de performance IA — Mai", type: "IA", date: "18/05/2026", taille: "—", format: "PDF", statut: "En génération" },
];

const formatColor: Record<string, string> = { PDF: "var(--danger)", CSV: "var(--accent)", Excel: "var(--info)" };

export default function RapportsPage() {
  return (
    <div>
      <Topbar title="Rapports" subtitle="Génération et export de rapports d'analyse" />
      <div style={{ padding: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <div style={{ display: "flex", gap: 8 }}>
            {["PDF", "CSV", "Excel"].map((f) => (
              <button key={f} className="btn-ghost" style={{ fontSize: 12 }}>
                <Download size={12} /> {f}
              </button>
            ))}
          </div>
          <button className="btn-primary">
            <FilePlus size={14} /> Générer un rapport
          </button>
        </div>

        {/* Quick generate cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 28 }}>
          {[
            { icon: FileText, label: "Rapport mensuel", desc: "Synthèse complète du mois en cours", color: "var(--danger)" },
            { icon: Calendar, label: "Rapport hebdomadaire", desc: "Activités et alertes de la semaine", color: "var(--warning)" },
            { icon: Download, label: "Export complet", desc: "Toutes les données au format CSV/Excel", color: "var(--accent)" },
          ].map((c) => (
            <div
              key={c.label}
              className="card"
              style={{ padding: 20, cursor: "pointer", transition: "all 0.15s" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border-accent)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; }}
            >
              <div style={{ width: 38, height: 38, borderRadius: 10, background: `${c.color}18`, border: `1px solid ${c.color}33`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>
                <c.icon size={18} color={c.color} />
              </div>
              <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)", marginBottom: 4 }}>{c.label}</div>
              <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{c.desc}</div>
            </div>
          ))}
        </div>

        {/* Reports table */}
        <div className="card" style={{ overflow: "hidden" }}>
          <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)" }}>
            <h3 className="font-display" style={{ fontSize: 14, fontWeight: 700 }}>Rapports générés</h3>
          </div>
          <table>
            <thead>
              <tr>
                <th>ID</th><th>Titre</th><th>Type</th><th>Format</th><th>Date</th><th>Taille</th><th>Statut</th><th>Action</th>
              </tr>
            </thead>
            <tbody>
              {rapports.map((r) => (
                <tr key={r.id}>
                  <td><span className="font-mono" style={{ fontSize: 12, color: "var(--accent)" }}>{r.id}</span></td>
                  <td style={{ fontWeight: 500, fontSize: 13 }}>{r.titre}</td>
                  <td><span className="badge-info" style={{ fontSize: 11, padding: "2px 8px", borderRadius: 20 }}>{r.type}</span></td>
                  <td>
                    <span className="font-mono" style={{ fontSize: 12, fontWeight: 700, color: formatColor[r.format] || "var(--text-primary)" }}>
                      {r.format}
                    </span>
                  </td>
                  <td style={{ fontSize: 12, color: "var(--text-muted)" }}>{r.date}</td>
                  <td className="font-mono" style={{ fontSize: 12 }}>{r.taille}</td>
                  <td>
                    <span className={r.statut === "Prêt" ? "badge-success" : "badge-warning"} style={{ fontSize: 11, padding: "2px 8px", borderRadius: 20 }}>
                      {r.statut}
                    </span>
                  </td>
                  <td>
                    <button className="btn-ghost" style={{ fontSize: 11, padding: "4px 10px" }} disabled={r.statut !== "Prêt"}>
                      <Download size={12} /> Télécharger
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

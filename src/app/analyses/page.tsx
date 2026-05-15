"use client";
import Topbar from "@/components/layout/Topbar";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar } from "recharts";
import { Brain, TrendingUp, Target, Zap } from "lucide-react";

const performanceModele = [
  { semaine: "S1", precision: 91, rappel: 87, f1: 89 },
  { semaine: "S2", precision: 93, rappel: 89, f1: 91 },
  { semaine: "S3", precision: 90, rappel: 92, f1: 91 },
  { semaine: "S4", precision: 95, rappel: 91, f1: 93 },
  { semaine: "S5", precision: 94, rappel: 93, f1: 93 },
  { semaine: "S6", precision: 96, rappel: 94, f1: 95 },
];

const radarData = [
  { subject: "Précision", A: 94 },
  { subject: "Rappel", A: 91 },
  { subject: "F1-Score", A: 92 },
  { subject: "AUC-ROC", A: 97 },
  { subject: "Spécificité", A: 88 },
  { subject: "Vitesse", A: 85 },
];

const analyses = [
  { id: "AN-001", modele: "Isolation Forest", type: "Anomalie", dossiers: 5420, alertes: 312, precision: "94.2%", statut: "Actif" },
  { id: "AN-002", modele: "XGBoost Classifier", type: "Classification", dossiers: 8900, alertes: 445, precision: "96.8%", statut: "Actif" },
  { id: "AN-003", modele: "Règles Métier", type: "Règles", dossiers: 10216, alertes: 488, precision: "89.1%", statut: "Actif" },
  { id: "AN-004", modele: "LSTM Séquentiel", type: "Comportement", dossiers: 3200, alertes: 98, precision: "91.5%", statut: "Entraînement" },
];

export default function AnalysesPage() {
  return (
    <div>
      <Topbar title="Analyses IA" subtitle="Performance des modèles de détection" />
      <div style={{ padding: 24 }}>
        {/* KPIs */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
          {[
            { label: "Précision globale", value: "94.2%", icon: Target, color: "var(--accent)" },
            { label: "Rappel moyen", value: "91.8%", icon: TrendingUp, color: "var(--info)" },
            { label: "F1-Score", value: "92.9%", icon: Zap, color: "var(--warning)" },
            { label: "Modèles actifs", value: "3/4", icon: Brain, color: "var(--danger)" },
          ].map((k) => (
            <div key={k.label} className="card" style={{ padding: 20 }}>
              <k.icon size={20} color={k.color} style={{ marginBottom: 12 }} />
              <div className="font-display" style={{ fontSize: 28, fontWeight: 800, color: k.color, marginBottom: 4 }}>
                {k.value}
              </div>
              <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{k.label}</div>
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 16, marginBottom: 24 }}>
          {/* Bar chart */}
          <div className="card" style={{ padding: 20 }}>
            <h3 className="font-display" style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>Performance hebdomadaire</h3>
            <p style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 20 }}>Précision, Rappel et F1-Score</p>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={performanceModele} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="semaine" stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} domain={[80, 100]} />
                <Tooltip contentStyle={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
                <Bar dataKey="precision" fill="var(--accent)" radius={[3, 3, 0, 0]} name="Précision" />
                <Bar dataKey="rappel" fill="var(--info)" radius={[3, 3, 0, 0]} name="Rappel" />
                <Bar dataKey="f1" fill="var(--warning)" radius={[3, 3, 0, 0]} name="F1-Score" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Radar */}
          <div className="card" style={{ padding: 20 }}>
            <h3 className="font-display" style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>Profil du modèle</h3>
            <p style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 10 }}>XGBoost Classifier</p>
            <ResponsiveContainer width="100%" height={230}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.07)" />
                <PolarAngleAxis dataKey="subject" stroke="var(--text-muted)" fontSize={11} />
                <Radar name="Modèle" dataKey="A" stroke="var(--accent)" fill="var(--accent)" fillOpacity={0.15} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Models table */}
        <div className="card" style={{ overflow: "hidden" }}>
          <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)" }}>
            <h3 className="font-display" style={{ fontSize: 14, fontWeight: 700 }}>Modèles déployés</h3>
          </div>
          <table>
            <thead>
              <tr>
                <th>ID</th><th>Modèle</th><th>Type</th><th>Dossiers traités</th><th>Alertes générées</th><th>Précision</th><th>Statut</th>
              </tr>
            </thead>
            <tbody>
              {analyses.map((a) => (
                <tr key={a.id}>
                  <td><span className="font-mono" style={{ fontSize: 12, color: "var(--accent)" }}>{a.id}</span></td>
                  <td style={{ fontWeight: 500 }}>{a.modele}</td>
                  <td><span className="badge-info" style={{ fontSize: 11, padding: "2px 8px", borderRadius: 20 }}>{a.type}</span></td>
                  <td className="font-mono" style={{ fontSize: 12 }}>{a.dossiers.toLocaleString()}</td>
                  <td className="font-mono" style={{ fontSize: 12 }}>{a.alertes}</td>
                  <td><span style={{ color: "var(--accent)", fontWeight: 700, fontSize: 13 }}>{a.precision}</span></td>
                  <td>
                    <span className={a.statut === "Actif" ? "badge-success" : "badge-warning"} style={{ fontSize: 11, padding: "2px 8px", borderRadius: 20 }}>
                      {a.statut}
                    </span>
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

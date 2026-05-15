"use client";
import Topbar from "@/components/layout/Topbar";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  TrendingUp,
  AlertTriangle,
  FileSearch,
  ShieldAlert,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
  Clock,
} from "lucide-react";

const alertesTrend = [
  { mois: "Jan", alertes: 180, resolues: 120 },
  { mois: "Fév", alertes: 220, resolues: 160 },
  { mois: "Mar", alertes: 195, resolues: 140 },
  { mois: "Avr", alertes: 310, resolues: 200 },
  { mois: "Mai", alertes: 280, resolues: 190 },
  { mois: "Juin", alertes: 390, resolues: 260 },
  { mois: "Juil", alertes: 450, resolues: 310 },
  { mois: "Août", alertes: 520, resolues: 370 },
  { mois: "Sep", alertes: 480, resolues: 340 },
  { mois: "Oct", alertes: 610, resolues: 420 },
];

const fraudeTypes = [
  { name: "Surfacturation", value: 45, color: "#ff4757" },
  { name: "Services non fournis", value: 25, color: "#ffa502" },
  { name: "Double facturation", value: 15, color: "#3ea6ff" },
  { name: "Usurpation identité", value: 10, color: "#a55eea" },
  { name: "Autres", value: 5, color: "#4a6070" },
];

const dernieresAlertes = [
  { id: "A-2024-0125", type: "Surfacturation", risque: "Élevé", date: "18/05/2026", statut: "En cours", etablissement: "Clinique Pasteur" },
  { id: "A-2024-0124", type: "Service non fourni", risque: "Élevé", date: "18/05/2026", statut: "En cours", etablissement: "CHU de Dakar" },
  { id: "A-2024-0123", type: "Double facturation", risque: "Moyen", date: "17/05/2026", statut: "À vérifier", etablissement: "Polyclinique El Hadj" },
  { id: "A-2024-0122", type: "Usurpation identité", risque: "Élevé", date: "17/05/2026", statut: "En cours", etablissement: "Centre Médical Yoff" },
  { id: "A-2024-0121", type: "Surfacturation", risque: "Faible", date: "16/05/2026", statut: "Résolu", etablissement: "Clinique du Plateau" },
];

const statCards = [
  {
    label: "Demandes analysées",
    value: "24 536",
    change: "+12.4%",
    up: true,
    icon: FileSearch,
    color: "var(--info)",
    colorDim: "var(--info-dim)",
  },
  {
    label: "Alertes détectées",
    value: "1 245",
    change: "+8.2%",
    up: true,
    icon: AlertTriangle,
    color: "var(--warning)",
    colorDim: "var(--warning-dim)",
  },
  {
    label: "Cas suspects",
    value: "312",
    change: "-3.1%",
    up: false,
    icon: ShieldAlert,
    color: "var(--danger)",
    colorDim: "var(--danger-dim)",
  },
  {
    label: "Taux de fraude estimé",
    value: "5.08%",
    change: "+0.3%",
    up: true,
    icon: TrendingUp,
    color: "var(--accent)",
    colorDim: "var(--accent-dim)",
  },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 8, padding: "10px 14px", fontSize: 12 }}>
        <p style={{ color: "var(--text-muted)", marginBottom: 6 }}>{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ color: p.color, marginBottom: 2 }}>
            {p.name === "alertes" ? "Alertes" : "Résolues"}: <strong>{p.value}</strong>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const RisqueBadge = ({ risque }: { risque: string }) => {
  const map: Record<string, string> = {
    "Élevé": "badge-danger",
    "Moyen": "badge-warning",
    "Faible": "badge-success",
  };
  return (
    <span className={map[risque] || "badge-info"} style={{ fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 20, display: "inline-block" }}>
      {risque}
    </span>
  );
};

const StatutBadge = ({ statut }: { statut: string }) => {
  const map: Record<string, string> = {
    "En cours": "badge-warning",
    "À vérifier": "badge-info",
    "Résolu": "badge-success",
  };
  return (
    <span className={map[statut] || "badge-info"} style={{ fontSize: 11, fontWeight: 500, padding: "2px 8px", borderRadius: 20, display: "inline-block" }}>
      {statut}
    </span>
  );
};

export default function DashboardPage() {
  return (
    <div>
      <Topbar title="Tableau de bord" subtitle="Vue d'ensemble de la détection de fraude" />

      <div style={{ padding: 24 }}>
        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
          {statCards.map((s, i) => (
            <div
              key={s.label}
              className="card stat-card animate-fade-up"
              style={{ padding: 20, animationDelay: `${i * 80}ms` }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 10,
                    background: s.colorDim,
                    border: `1px solid ${s.color}33`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <s.icon size={18} color={s.color} />
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 3,
                    fontSize: 11,
                    fontWeight: 600,
                    color: s.up ? "var(--accent)" : "var(--danger)",
                  }}
                >
                  {s.up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                  {s.change}
                </div>
              </div>
              <div className="font-display" style={{ fontSize: 26, fontWeight: 700, color: "var(--text-primary)", marginBottom: 4 }}>
                {s.value}
              </div>
              <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Charts row */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 16, marginBottom: 24 }}>
          {/* Area chart */}
          <div className="card animate-fade-up" style={{ padding: 20, animationDelay: "320ms" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <div>
                <h3 className="font-display" style={{ fontSize: 14, fontWeight: 700, color: "var(--text-primary)" }}>
                  Évolution des alertes
                </h3>
                <p style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>Alertes détectées vs résolues</p>
              </div>
              <div style={{ display: "flex", gap: 12, fontSize: 11 }}>
                <span style={{ display: "flex", alignItems: "center", gap: 5, color: "var(--text-muted)" }}>
                  <span style={{ width: 10, height: 3, background: "var(--warning)", display: "inline-block", borderRadius: 2 }} />
                  Alertes
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: 5, color: "var(--text-muted)" }}>
                  <span style={{ width: 10, height: 3, background: "var(--accent)", display: "inline-block", borderRadius: 2 }} />
                  Résolues
                </span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={alertesTrend}>
                <defs>
                  <linearGradient id="alertesGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ffa502" stopOpacity={0.18} />
                    <stop offset="95%" stopColor="#ffa502" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="resoluesGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00e578" stopOpacity={0.18} />
                    <stop offset="95%" stopColor="#00e578" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="mois" stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="alertes" stroke="#ffa502" strokeWidth={2} fill="url(#alertesGrad)" />
                <Area type="monotone" dataKey="resolues" stroke="#00e578" strokeWidth={2} fill="url(#resoluesGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Pie chart */}
          <div className="card animate-fade-up" style={{ padding: 20, animationDelay: "400ms" }}>
            <h3 className="font-display" style={{ fontSize: 14, fontWeight: 700, color: "var(--text-primary)", marginBottom: 4 }}>
              Répartition des fraudes
            </h3>
            <p style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 16 }}>Par type d&apos;anomalie</p>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <ResponsiveContainer width={160} height={160}>
                <PieChart>
                  <Pie data={fraudeTypes} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                    {fraudeTypes.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="transparent" />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 12 }}>
              {fraudeTypes.map((t) => (
                <div key={t.name} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: t.color, flexShrink: 0 }} />
                  <span style={{ fontSize: 12, color: "var(--text-secondary)", flex: 1 }}>{t.name}</span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: t.color, fontFamily: "JetBrains Mono, monospace" }}>
                    {t.value}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Score de risque + Alertes récentes */}
        <div style={{ display: "grid", gridTemplateColumns: "260px 1fr", gap: 16 }}>
          {/* Risk score */}
          <div className="card animate-fade-up" style={{ padding: 20, animationDelay: "480ms" }}>
            <h3 className="font-display" style={{ fontSize: 14, fontWeight: 700, color: "var(--text-primary)", marginBottom: 4 }}>
              Score de risque
            </h3>
            <p style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 20 }}>Évaluation globale</p>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
              <div
                style={{
                  width: 120,
                  height: 120,
                  borderRadius: "50%",
                  background: "conic-gradient(#ff4757 0deg, #ffa502 100deg, #00e578 220deg, rgba(255,255,255,0.05) 220deg)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 0 30px rgba(255, 71, 87, 0.2)",
                }}
              >
                <div
                  style={{
                    width: 90,
                    height: 90,
                    borderRadius: "50%",
                    background: "var(--bg-card)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span className="font-display" style={{ fontSize: 26, fontWeight: 800, color: "#ff4757" }}>85</span>
                  <span style={{ fontSize: 10, color: "var(--text-muted)" }}>/100</span>
                </div>
              </div>
            </div>
            <div
              style={{
                background: "var(--danger-dim)",
                border: "1px solid rgba(255,71,87,0.2)",
                borderRadius: 8,
                padding: "8px 12px",
                textAlign: "center",
              }}
            >
              <span style={{ fontSize: 12, fontWeight: 700, color: "var(--danger)" }}>🔴 Risque élevé</span>
            </div>
            <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                { label: "Surfacturation", val: 85, color: "var(--danger)" },
                { label: "Doublons", val: 42, color: "var(--warning)" },
                { label: "Identité", val: 61, color: "var(--info)" },
              ].map((item) => (
                <div key={item.label}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                    <span style={{ fontSize: 11, color: "var(--text-muted)" }}>{item.label}</span>
                    <span style={{ fontSize: 11, fontWeight: 600, color: item.color, fontFamily: "JetBrains Mono, monospace" }}>{item.val}%</span>
                  </div>
                  <div style={{ height: 4, background: "rgba(255,255,255,0.06)", borderRadius: 2 }}>
                    <div style={{ height: 4, width: `${item.val}%`, background: item.color, borderRadius: 2, transition: "width 1s ease" }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent alerts table */}
          <div className="card animate-fade-up" style={{ padding: 0, overflow: "hidden", animationDelay: "560ms" }}>
            <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <h3 className="font-display" style={{ fontSize: 14, fontWeight: 700, color: "var(--text-primary)" }}>
                  Dernières alertes
                </h3>
                <p style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>Cas suspects récents</p>
              </div>
              <a href="/alertes" style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12, color: "var(--accent)", textDecoration: "none", fontWeight: 500 }}>
                <Eye size={13} />
                Voir tout
              </a>
            </div>
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Type</th>
                  <th>Établissement</th>
                  <th>Risque</th>
                  <th>Date</th>
                  <th>Statut</th>
                </tr>
              </thead>
              <tbody>
                {dernieresAlertes.map((a) => (
                  <tr key={a.id} style={{ cursor: "pointer" }}>
                    <td>
                      <span className="font-mono" style={{ fontSize: 12, color: "var(--accent)" }}>{a.id}</span>
                    </td>
                    <td style={{ color: "var(--text-primary)", fontSize: 13 }}>{a.type}</td>
                    <td style={{ color: "var(--text-secondary)", fontSize: 12 }}>{a.etablissement}</td>
                    <td><RisqueBadge risque={a.risque} /></td>
                    <td>
                      <span style={{ display: "flex", alignItems: "center", gap: 5, color: "var(--text-muted)", fontSize: 12 }}>
                        <Clock size={11} />
                        {a.date}
                      </span>
                    </td>
                    <td><StatutBadge statut={a.statut} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

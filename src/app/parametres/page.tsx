"use client";
import Topbar from "@/components/layout/Topbar";
import { useState } from "react";
import { Shield, Bell, Database, Users, Key, Save } from "lucide-react";

const sections = [
  { id: "general", label: "Général", icon: Shield },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "modeles", label: "Modèles IA", icon: Database },
  { id: "utilisateurs", label: "Utilisateurs", icon: Users },
  { id: "api", label: "API & Sécurité", icon: Key },
];

const utilisateurs = [
  { nom: "Admin Diallo", email: "admin@fraudshield.sn", role: "Administrateur", statut: "Actif" },
  { nom: "Analyse Sall", email: "sall@fraudshield.sn", role: "Agent d'analyse", statut: "Actif" },
  { nom: "Ibou Ndiaye", email: "indiaye@fraudshield.sn", role: "Superviseur", statut: "Actif" },
  { nom: "Fatou Ba", email: "fba@fraudshield.sn", role: "Agent d'analyse", statut: "Inactif" },
];

export default function ParametresPage() {
  const [activeSection, setActiveSection] = useState("general");
  const [seuil, setSeuil] = useState(75);
  const [notifEmail, setNotifEmail] = useState(true);
  const [notifSms, setNotifSms] = useState(false);
  const [autoAnalyse, setAutoAnalyse] = useState(true);

  const Toggle = ({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) => (
    <button
      onClick={() => onChange(!value)}
      style={{
        width: 44,
        height: 24,
        borderRadius: 12,
        background: value ? "var(--accent)" : "rgba(255,255,255,0.1)",
        border: "none",
        cursor: "pointer",
        position: "relative",
        transition: "background 0.2s",
        flexShrink: 0,
      }}
    >
      <span
        style={{
          position: "absolute",
          top: 3,
          left: value ? 23 : 3,
          width: 18,
          height: 18,
          borderRadius: "50%",
          background: "#fff",
          transition: "left 0.2s",
          display: "block",
        }}
      />
    </button>
  );

  return (
    <div>
      <Topbar title="Paramètres" subtitle="Configuration de la plateforme" />
      <div style={{ padding: 24, display: "grid", gridTemplateColumns: "220px 1fr", gap: 20 }}>
        {/* Sidebar nav */}
        <div className="card" style={{ padding: 10, height: "fit-content" }}>
          {sections.map((s) => (
            <button
              key={s.id}
              onClick={() => setActiveSection(s.id)}
              className={`sidebar-link ${activeSection === s.id ? "active" : ""}`}
              style={{ width: "100%", border: "none", background: "none", marginBottom: 2 }}
            >
              <s.icon size={15} />
              {s.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {activeSection === "general" && (
            <div className="card" style={{ padding: 24 }}>
              <h3 className="font-display" style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>Paramètres généraux</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                <div>
                  <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                    Nom de la plateforme
                  </label>
                  <input className="input" defaultValue="FraudShield Santé" />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                    Seuil d&apos;alerte IA : <span style={{ color: "var(--accent)" }}>{seuil}%</span>
                  </label>
                  <input type="range" min={0} max={100} value={seuil} onChange={(e) => setSeuil(Number(e.target.value))} style={{ width: "100%", accentColor: "var(--accent)" }} />
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "var(--text-muted)", marginTop: 4 }}>
                    <span>0% (Tout signaler)</span><span>100% (Seuil strict)</span>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 500, color: "var(--text-primary)" }}>Analyse automatique</div>
                    <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Analyser les dossiers dès leur importation</div>
                  </div>
                  <Toggle value={autoAnalyse} onChange={setAutoAnalyse} />
                </div>
              </div>
            </div>
          )}

          {activeSection === "notifications" && (
            <div className="card" style={{ padding: 24 }}>
              <h3 className="font-display" style={{ fontSize: 16, fontWeight: 700, marginBottom: 20 }}>Notifications</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                {[
                  { label: "Notifications par email", desc: "Recevoir les alertes par email", val: notifEmail, set: setNotifEmail },
                  { label: "Notifications SMS", desc: "Recevoir les alertes critiques par SMS", val: notifSms, set: setNotifSms },
                ].map((item) => (
                  <div key={item.label} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 0", borderBottom: "1px solid var(--border)" }}>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 500, color: "var(--text-primary)" }}>{item.label}</div>
                      <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{item.desc}</div>
                    </div>
                    <Toggle value={item.val} onChange={item.set} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === "utilisateurs" && (
            <div className="card" style={{ overflow: "hidden" }}>
              <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h3 className="font-display" style={{ fontSize: 14, fontWeight: 700 }}>Gestion des utilisateurs</h3>
                <button className="btn-primary" style={{ fontSize: 12 }}>+ Inviter un utilisateur</button>
              </div>
              <table>
                <thead>
                  <tr><th>Nom</th><th>Email</th><th>Rôle</th><th>Statut</th><th>Action</th></tr>
                </thead>
                <tbody>
                  {utilisateurs.map((u) => (
                    <tr key={u.email}>
                      <td style={{ fontWeight: 500, fontSize: 13 }}>{u.nom}</td>
                      <td style={{ fontSize: 12, color: "var(--text-muted)" }}>{u.email}</td>
                      <td>
                        <span className="badge-info" style={{ fontSize: 11, padding: "2px 8px", borderRadius: 20 }}>{u.role}</span>
                      </td>
                      <td>
                        <span className={u.statut === "Actif" ? "badge-success" : "badge-danger"} style={{ fontSize: 11, padding: "2px 8px", borderRadius: 20 }}>
                          {u.statut}
                        </span>
                      </td>
                      <td>
                        <button className="btn-ghost" style={{ fontSize: 11, padding: "4px 10px" }}>Éditer</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {(activeSection === "modeles" || activeSection === "api") && (
            <div className="card" style={{ padding: 24, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: 200 }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>🔧</div>
              <h3 className="font-display" style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>
                {activeSection === "modeles" ? "Configuration des modèles IA" : "API & Sécurité"}
              </h3>
              <p style={{ fontSize: 13, color: "var(--text-muted)", textAlign: "center" }}>
                Cette section sera disponible lors de l&apos;intégration du backend.
              </p>
              <div style={{ marginTop: 16, padding: "8px 14px", background: "var(--accent-dim)", border: "1px solid var(--border-accent)", borderRadius: 8, fontSize: 12, color: "var(--accent)" }}>
                TODO: Intégrer l&apos;API backend
              </div>
            </div>
          )}

          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <button className="btn-primary">
              <Save size={14} /> Enregistrer les modifications
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

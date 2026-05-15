"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Shield,
  LayoutDashboard,
  Bell,
  BarChart3,
  Search,
  FileText,
  Settings,
  LogOut,
  ChevronRight,
  Activity,
} from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Tableau de bord", icon: LayoutDashboard },
  { href: "/alertes", label: "Alertes", icon: Bell, badge: 12 },
  { href: "/analyses", label: "Analyses", icon: BarChart3 },
  { href: "/investigations", label: "Investigations", icon: Search },
  { href: "/rapports", label: "Rapports", icon: FileText },
  { href: "/parametres", label: "Paramètres", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      style={{
        width: 240,
        minHeight: "100vh",
        background: "var(--bg-secondary)",
        borderRight: "1px solid var(--border)",
        display: "flex",
        flexDirection: "column",
        position: "fixed",
        top: 0,
        left: 0,
        bottom: 0,
        zIndex: 40,
      }}
    >
      {/* Logo */}
      <div
        style={{
          padding: "20px 16px",
          borderBottom: "1px solid var(--border)",
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: 9,
            background: "var(--accent-dim)",
            border: "1px solid var(--border-accent)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <Shield size={18} color="var(--accent)" />
        </div>
        <div>
          <div className="font-display" style={{ fontSize: 14, fontWeight: 700, color: "var(--text-primary)", lineHeight: 1.2 }}>
            FraudShield
          </div>
          <div style={{ fontSize: 10, color: "var(--text-muted)", letterSpacing: "0.05em" }}>SANTÉ</div>
        </div>
      </div>

      {/* Live indicator */}
      <div style={{ padding: "10px 16px", borderBottom: "1px solid var(--border)" }}>
        <div
          style={{
            background: "var(--accent-dim)",
            border: "1px solid var(--border-accent)",
            borderRadius: 7,
            padding: "6px 10px",
            display: "flex",
            alignItems: "center",
            gap: 7,
          }}
        >
          <Activity size={12} color="var(--accent)" />
          <span style={{ fontSize: 11, color: "var(--accent)", fontWeight: 600, fontFamily: "JetBrains Mono, monospace" }}>
            SYSTÈME ACTIF
          </span>
          <div
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: "var(--accent)",
              marginLeft: "auto",
              animation: "pulse2 2s ease-in-out infinite",
            }}
          />
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "12px 10px", display: "flex", flexDirection: "column", gap: 2 }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", padding: "6px 4px", marginBottom: 4 }}>
          Navigation
        </div>
        {navItems.map(({ href, label, icon: Icon, badge }) => {
          const isActive = pathname === href || (href !== "/dashboard" && pathname.startsWith(href));
          return (
            <Link key={href} href={href} className={`sidebar-link ${isActive ? "active" : ""}`}>
              <Icon size={16} />
              <span style={{ flex: 1 }}>{label}</span>
              {badge && (
                <span
                  style={{
                    background: isActive ? "rgba(0,229,120,0.25)" : "var(--danger-dim)",
                    color: isActive ? "var(--accent)" : "var(--danger)",
                    fontSize: 10,
                    fontWeight: 700,
                    padding: "1px 6px",
                    borderRadius: 20,
                  }}
                >
                  {badge}
                </span>
              )}
              {isActive && <ChevronRight size={13} style={{ opacity: 0.6 }} />}
            </Link>
          );
        })}
      </nav>

      {/* User */}
      <div style={{ padding: "12px 10px", borderTop: "1px solid var(--border)" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 12px",
            borderRadius: 8,
            background: "rgba(255,255,255,0.03)",
            marginBottom: 8,
          }}
        >
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #00e578, #009650)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 12,
              fontWeight: 700,
              color: "#000",
              flexShrink: 0,
            }}
          >
            AD
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text-primary)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              Admin Diallo
            </div>
            <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Administrateur</div>
          </div>
        </div>
        <button
          onClick={() => window.location.href = "/"}
          className="sidebar-link"
          style={{ width: "100%", border: "none", background: "none" }}
        >
          <LogOut size={15} />
          Déconnexion
        </button>
      </div>
    </aside>
  );
}

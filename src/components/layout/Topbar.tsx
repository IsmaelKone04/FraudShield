"use client";
import { Bell, Search, RefreshCw } from "lucide-react";
import { useState } from "react";

interface TopbarProps {
  title: string;
  subtitle?: string;
}

export default function Topbar({ title, subtitle }: TopbarProps) {
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  const now = new Date().toLocaleString("fr-FR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <header
      style={{
        height: 64,
        borderBottom: "1px solid var(--border)",
        background: "rgba(8, 13, 20, 0.8)",
        backdropFilter: "blur(12px)",
        display: "flex",
        alignItems: "center",
        padding: "0 24px",
        gap: 16,
        position: "sticky",
        top: 0,
        zIndex: 30,
      }}
    >
      <div style={{ flex: 1 }}>
        <h1
          className="font-display"
          style={{ fontSize: 17, fontWeight: 700, color: "var(--text-primary)", lineHeight: 1.2 }}
        >
          {title}
        </h1>
        {subtitle && (
          <p style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 1 }}>{subtitle}</p>
        )}
      </div>

      {/* Search */}
      <div style={{ position: "relative" }}>
        <Search size={14} color="var(--text-muted)" style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)" }} />
        <input
          className="input"
          placeholder="Rechercher un dossier..."
          style={{ width: 220, paddingLeft: 32, paddingRight: 12, height: 36, fontSize: 13 }}
        />
      </div>

      {/* Refresh */}
      <button
        onClick={handleRefresh}
        className="btn-ghost"
        style={{ padding: "7px 10px", gap: 6 }}
        title="Actualiser"
      >
        <RefreshCw size={14} style={{ animation: refreshing ? "spin 1s linear infinite" : "none" }} />
        <span style={{ fontSize: 12 }}>{now}</span>
      </button>

      {/* Notifications */}
      <button
        style={{
          position: "relative",
          background: "rgba(255,255,255,0.04)",
          border: "1px solid var(--border)",
          borderRadius: 8,
          padding: 8,
          cursor: "pointer",
          color: "var(--text-secondary)",
          transition: "all 0.15s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-primary)")}
        onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-secondary)")}
      >
        <Bell size={16} />
        <span
          style={{
            position: "absolute",
            top: 5,
            right: 5,
            width: 7,
            height: 7,
            background: "var(--danger)",
            borderRadius: "50%",
            border: "1.5px solid var(--bg-primary)",
          }}
        />
      </button>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </header>
  );
}

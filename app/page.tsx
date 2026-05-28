"use client";

import React, { useState, useEffect } from "react";
import Telemetry from "@/components/Telemetry";
import CosmoAtlas from "@/components/CosmoAtlas";
import GravityLab from "@/components/GravityLab";
import ShipAI from "@/components/ShipAI";

type TabName = "telemetry" | "atlas" | "gravity" | "ai";

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabName>("telemetry");
  const [currentTime, setCurrentTime] = useState<string>("");

  useEffect(() => {
    // Ship clock ticking
    const updateTime = () => {
      const date = new Date();
      const timeStr = date.toLocaleTimeString("es-ES", { hour12: false });
      setCurrentTime(timeStr);
    };
    
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main style={styles.main}>
      <header className="glass-panel" style={styles.header}>
        {/* Logo and OS info */}
        <div style={styles.brandContainer}>
          <div style={styles.neonDot} />
          <div>
            <h1 className="cyber-title" style={styles.title}>
              ASTROSPHERE OPERATING SYSTEM
            </h1>
            <p className="telemetry-font" style={styles.subtitle}>
              SISTEMA CENTRAL DE NAVEGACIÓN // PROXIMA CENTAURI MISSION V
            </p>
          </div>
        </div>

        {/* Global telemetry tickers */}
        <div style={styles.headerInfo}>
          <div className="telemetry-font" style={styles.ticker}>
            <span style={styles.tickerLabel}>TIEMPO DE MISIÓN:</span>
            <span style={styles.tickerValue}>{currentTime || "00:00:00"}</span>
          </div>
          <div className="telemetry-font" style={styles.ticker}>
            <span style={styles.tickerLabel}>ENLACE DE RED:</span>
            <span style={{ ...styles.tickerValue, color: "var(--accent-green)" }}>CONFIRMADO [98%]</span>
          </div>
        </div>
      </header>

      {/* Tabs navigation panel */}
      <div style={styles.tabsContainer}>
        <button
          className={`cyber-tab ${activeTab === "telemetry" ? "active" : ""}`}
          onClick={() => setActiveTab("telemetry")}
        >
          🛰️ TELEMETRÍA DE CRUCERO
        </button>
        <button
          className={`cyber-tab ${activeTab === "atlas" ? "active" : ""}`}
          onClick={() => setActiveTab("atlas")}
        >
          🌌 COSMO-ATLAS EXOPLANETARIO
        </button>
        <button
          className={`cyber-tab ${activeTab === "gravity" ? "active" : ""}`}
          onClick={() => setActiveTab("gravity")}
        >
          ☄️ LABORATORIO DE GRAVEDAD
        </button>
        <button
          className={`cyber-tab ${activeTab === "ai" ? "active" : ""}`}
          onClick={() => setActiveTab("ai")}
        >
          🤖 ORDENADOR A.I. H.A.L.O.
        </button>
      </div>

      {/* Active screen content render */}
      <div style={styles.contentContainer}>
        {activeTab === "telemetry" && <Telemetry />}
        {activeTab === "atlas" && <CosmoAtlas />}
        {activeTab === "gravity" && <GravityLab />}
        {activeTab === "ai" && <ShipAI />}
      </div>

      {/* Bottom system status bar */}
      <footer className="glass-panel telemetry-font" style={styles.footerBar}>
        <span>SISTEMA: EN ESPERA // MODO SEGURO: DESACTIVADO // ANTIGRAVEDAD COUPLER: OPERATIVO</span>
        <span style={{ color: "var(--accent-cyan)" }}>ASTROSPHERE HUB v1.0.0</span>
      </footer>
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  main: {
    maxWidth: "1400px",
    margin: "0 auto",
    padding: "1.5rem",
    display: "flex",
    flexDirection: "column",
    gap: "1.5rem",
    minHeight: "100vh",
  },
  header: {
    padding: "1rem 1.5rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "1rem",
    background: "rgba(16, 16, 35, 0.6)",
  },
  brandContainer: {
    display: "flex",
    alignItems: "center",
    gap: "1rem",
  },
  neonDot: {
    width: "12px",
    height: "12px",
    borderRadius: "50%",
    background: "var(--accent-cyan)",
    boxShadow: "0 0 10px var(--accent-cyan), 0 0 20px var(--accent-cyan)",
    animation: "pulse-slow 2s infinite ease-in-out",
  },
  title: {
    fontSize: "1.2rem",
    margin: 0,
  },
  subtitle: {
    fontSize: "0.65rem",
    color: "var(--text-muted)",
    letterSpacing: "0.08em",
    marginTop: "0.1rem",
  },
  headerInfo: {
    display: "flex",
    gap: "2rem",
  },
  ticker: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    gap: "0.1rem",
  },
  tickerLabel: {
    fontSize: "0.6rem",
    color: "var(--text-muted)",
    letterSpacing: "0.05em",
  },
  tickerValue: {
    fontSize: "0.9rem",
    fontWeight: "bold",
    color: "var(--text-primary)",
  },
  tabsContainer: {
    display: "flex",
    borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
    gap: "0.5rem",
    overflowX: "auto",
    paddingBottom: "1px",
    scrollbarWidth: "none", // Hide scrollbar for standard
  },
  contentContainer: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    transition: "var(--transition-smooth)",
  },
  footerBar: {
    padding: "0.6rem 1.2rem",
    fontSize: "0.65rem",
    color: "var(--text-muted)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    letterSpacing: "0.05em",
    background: "rgba(6, 6, 12, 0.8)",
  },
};

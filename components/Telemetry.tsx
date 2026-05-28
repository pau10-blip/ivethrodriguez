"use client";

import React, { useState, useEffect } from "react";

export default function Telemetry() {
  const [shieldStatus, setShieldStatus] = useState<number>(92.4);
  const [warpSpeed, setWarpSpeed] = useState<number>(0.87);
  const [isWarping, setIsWarping] = useState<boolean>(false);
  const [reactorTemp, setReactorTemp] = useState<number>(12.4);
  const [lifeSupport, setLifeSupport] = useState<number>(98.2);
  const [logs, setLogs] = useState<string[]>([
    "SYSINIT: SISTEMA CUÁNTICO ONLINE.",
    "NAV: Trayectoria fijada hacia Próxima Centauri b.",
    "BIOS: Crew en estado de hipersueño estable.",
  ]);

  // Effect to slightly simulate real-time variations in values
  useEffect(() => {
    const interval = setInterval(() => {
      // Small random variations
      setReactorTemp((prev) => +(prev + (Math.random() - 0.5) * 0.1).toFixed(2));
      setLifeSupport((prev) => {
        const next = prev - 0.01;
        return +(next < 95 ? 98.2 : next).toFixed(2);
      });

      if (isWarping) {
        setWarpSpeed((prev) => +(prev + (Math.random() - 0.4) * 0.05).toFixed(2));
        setShieldStatus((prev) => +(Math.max(80, prev - (Math.random() * 0.1))).toFixed(1));
      } else {
        setWarpSpeed((prev) => +(prev > 0.87 ? prev - 0.05 : 0.87).toFixed(2));
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [isWarping]);

  const addLog = (message: string) => {
    const time = new Date().toLocaleTimeString("es-ES", { hour12: false });
    setLogs((prev) => [`[${time}] ${message}`, ...prev.slice(0, 7)]);
  };

  const handleWarp = () => {
    if (isWarping) {
      setIsWarping(false);
      addLog("WARP: Motor de Curvatura desacoplado. Retorno a crucero.");
    } else {
      setIsWarping(true);
      addLog("WARP: Motor de Curvatura acoplado. Distorsión hiperespacial al 100%.");
    }
  };

  const handleShieldRecharge = () => {
    setShieldStatus(100);
    addLog("SYS: Recarga de escudos deflectores completada. Modulador alineado.");
  };

  const runDiagnostic = () => {
    addLog("SYS: Iniciando autodiagnóstico cuántico...");
    setTimeout(() => {
      addLog("DIAGNOSTIC: Núcleo fusión [OK] - Soporte vital [100%] - Casco exterior [INTEGRO]");
    }, 1500);
  };

  return (
    <div style={styles.grid}>
      {/* Primary stats widget */}
      <div className="glass-panel" style={styles.cardLarge}>
        <div style={styles.cardHeader}>
          <div style={styles.cardHeaderIndicator} />
          <h3 style={styles.cardTitle}>SISTEMAS PRINCIPALES Y PROPULSIÓN</h3>
        </div>

        <div style={styles.vitalsGrid}>
          {/* Warp velocity */}
          <div style={styles.vitalBox}>
            <span style={styles.vitalLabel}>VELOCIDAD DE CURVATURA</span>
            <div style={styles.vitalValueContainer}>
              <span className="telemetry-font" style={{ ...styles.vitalValue, color: "var(--accent-cyan)", textShadow: "var(--neon-glow-cyan)" }}>
                {warpSpeed.toFixed(2)} <span style={styles.unit}>c</span>
              </span>
            </div>
            <div style={styles.progressBarBg}>
              <div
                style={{
                  ...styles.progressBarFill,
                  width: `${Math.min(100, (warpSpeed / 3) * 100)}%`,
                  background: "var(--accent-cyan)",
                  boxShadow: "var(--neon-glow-cyan)",
                }}
              />
            </div>
            <span style={styles.vitalSub}>Velocidad de la luz ({isWarping ? "Warp Drive Activo" : "Estándar"})</span>
          </div>

          {/* Shield status */}
          <div style={styles.vitalBox}>
            <span style={styles.vitalLabel}>ESCUDOS DEFLECTORES</span>
            <div style={styles.vitalValueContainer}>
              <span className="telemetry-font" style={{ ...styles.vitalValue, color: "var(--accent-green)", textShadow: "var(--neon-glow-green)" }}>
                {shieldStatus}%
              </span>
            </div>
            <div style={styles.progressBarBg}>
              <div
                style={{
                  ...styles.progressBarFill,
                  width: `${shieldStatus}%`,
                  background: "var(--accent-green)",
                  boxShadow: "var(--neon-glow-green)",
                }}
              />
            </div>
            <span style={styles.vitalSub}>Estabilidad de campo electromagnético</span>
          </div>

          {/* Fusion Core */}
          <div style={styles.vitalBox}>
            <span style={styles.vitalLabel}>REACTOR DE FUSIÓN NÚCLEO</span>
            <div style={styles.vitalValueContainer}>
              <span className="telemetry-font" style={{ ...styles.vitalValue, color: "var(--accent-orange)", textShadow: "var(--neon-glow-orange)" }}>
                {reactorTemp} <span style={styles.unit}>MK</span>
              </span>
            </div>
            <div style={styles.progressBarBg}>
              <div
                style={{
                  ...styles.progressBarFill,
                  width: `${Math.min(100, (reactorTemp / 20) * 100)}%`,
                  background: "var(--accent-orange)",
                  boxShadow: "var(--neon-glow-orange)",
                }}
              />
            </div>
            <span style={styles.vitalSub}>Temperatura interna del plasma en Kelvin</span>
          </div>

          {/* Life support */}
          <div style={styles.vitalBox}>
            <span style={styles.vitalLabel}>SOPORTE VITAL O2</span>
            <div style={styles.vitalValueContainer}>
              <span className="telemetry-font" style={{ ...styles.vitalValue, color: "var(--accent-cyan)" }}>
                {lifeSupport}%
              </span>
            </div>
            <div style={styles.progressBarBg}>
              <div
                style={{
                  ...styles.progressBarFill,
                  width: `${lifeSupport}%`,
                  background: "var(--accent-cyan)",
                }}
              />
            </div>
            <span style={styles.vitalSub}>Presión parcial y niveles de oxígeno</span>
          </div>
        </div>

        {/* Action button bar */}
        <div style={styles.buttonBar}>
          <button className="cyber-button" onClick={handleWarp}>
            {isWarping ? "DESACOPLAR WARP" : "INICIAR MOTOR WARP"}
          </button>
          <button className="cyber-button" onClick={handleShieldRecharge}>
            RECARGAR ESCUDOS
          </button>
          <button className="cyber-button" onClick={runDiagnostic}>
            AUTODIAGNÓSTICO
          </button>
        </div>
      </div>

      {/* Side widget for alert log */}
      <div className="glass-panel scanline-effect" style={{ ...styles.cardSide, padding: "1.5rem" }}>
        <div style={styles.cardHeader}>
          <div style={{ ...styles.cardHeaderIndicator, background: "var(--accent-cyan)" }} />
          <h3 style={styles.cardTitle}>REGISTRO DE TELEMETRÍA (LOG)</h3>
        </div>
        <div className="telemetry-font" style={styles.logContainer}>
          {logs.map((log, index) => (
            <div key={index} style={{ ...styles.logItem, opacity: 1 - index * 0.12 }}>
              {log}
            </div>
          ))}
        </div>
      </div>

      {/* Crew vitals dashboard */}
      <div className="glass-panel" style={styles.cardFull}>
        <div style={styles.cardHeader}>
          <div style={{ ...styles.cardHeaderIndicator, background: "var(--accent-nebula)" }} />
          <h3 style={styles.cardTitle}>MONITOR DE SIGNOS VITALES DEL PERSONAL (HIPERSUEÑO)</h3>
        </div>

        <div style={styles.crewGrid}>
          {/* Crew 1 */}
          <div style={styles.crewCard}>
            <div style={styles.crewAvatar}>👩‍🚀</div>
            <div>
              <div style={styles.crewName}>Dra. Elena Rostova (Comandante)</div>
              <div style={styles.crewStatus}>
                <span style={styles.vitalDotGreen} /> HIPERSUEÑO ESTABLE
              </div>
            </div>
            <div className="telemetry-font" style={styles.crewMetric}>
              <span>PULSO</span>
              <span style={{ color: "var(--accent-cyan)" }}>38 ppm</span>
            </div>
            <div className="telemetry-font" style={styles.crewMetric}>
              <span>TEMP</span>
              <span style={{ color: "var(--accent-cyan)" }}>34.2 °C</span>
            </div>
          </div>

          {/* Crew 2 */}
          <div style={styles.crewCard}>
            <div style={styles.crewAvatar}>👨‍🚀</div>
            <div>
              <div style={styles.crewName}>Ing. Alex Mercer (Jefe Máquinas)</div>
              <div style={styles.crewStatus}>
                <span style={styles.vitalDotGreen} /> HIPERSUEÑO ESTABLE
              </div>
            </div>
            <div className="telemetry-font" style={styles.crewMetric}>
              <span>PULSO</span>
              <span style={{ color: "var(--accent-cyan)" }}>36 ppm</span>
            </div>
            <div className="telemetry-font" style={styles.crewMetric}>
              <span>TEMP</span>
              <span style={{ color: "var(--accent-cyan)" }}>34.0 °C</span>
            </div>
          </div>

          {/* Crew 3 */}
          <div style={styles.crewCard}>
            <div style={styles.crewAvatar}>🤖</div>
            <div>
              <div style={styles.crewName}>C-OS 9000 (Sintético)</div>
              <div style={styles.crewStatus}>
                <span style={styles.vitalDotGreen} /> ONLINE / EN GUARDIA
              </div>
            </div>
            <div className="telemetry-font" style={styles.crewMetric}>
              <span>CPU</span>
              <span style={{ color: "var(--accent-cyan)" }}>14.2 GFLOPs</span>
            </div>
            <div className="telemetry-font" style={styles.crewMetric}>
              <span>BATERÍA</span>
              <span style={{ color: "var(--accent-green)" }}>98.9%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  grid: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr",
    gap: "1.5rem",
    width: "100%",
  },
  cardLarge: {
    padding: "1.5rem",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    gap: "1.5rem",
  },
  cardSide: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
    background: "rgba(10, 10, 24, 0.6)",
  },
  cardFull: {
    gridColumn: "1 / -1",
    padding: "1.5rem",
  },
  cardHeader: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
    paddingBottom: "0.75rem",
  },
  cardHeaderIndicator: {
    width: "8px",
    height: "8px",
    borderRadius: "50%",
    background: "var(--accent-nebula)",
    boxShadow: "0 0 8px var(--accent-nebula)",
  },
  cardTitle: {
    fontSize: "0.9rem",
    fontWeight: "600",
    letterSpacing: "0.08em",
    color: "var(--text-secondary)",
  },
  vitalsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "1.5rem",
    padding: "1rem 0",
  },
  vitalBox: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
  },
  vitalLabel: {
    fontSize: "0.75rem",
    fontWeight: "600",
    letterSpacing: "0.05em",
    color: "var(--text-muted)",
  },
  vitalValueContainer: {
    display: "flex",
    alignItems: "baseline",
    gap: "0.25rem",
  },
  vitalValue: {
    fontSize: "2.2rem",
    fontWeight: "bold",
  },
  unit: {
    fontSize: "0.9rem",
    color: "var(--text-muted)",
    fontWeight: "normal",
    marginLeft: "0.2rem",
  },
  progressBarBg: {
    height: "4px",
    background: "rgba(255, 255, 255, 0.05)",
    borderRadius: "2px",
    width: "100%",
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    borderRadius: "2px",
    transition: "width 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
  },
  vitalSub: {
    fontSize: "0.7rem",
    color: "var(--text-muted)",
  },
  buttonBar: {
    display: "flex",
    gap: "1rem",
    marginTop: "1rem",
  },
  logContainer: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "0.6rem",
    fontSize: "0.8rem",
    color: "var(--accent-cyan)",
    padding: "0.5rem",
    borderRadius: "8px",
    background: "rgba(0, 0, 0, 0.3)",
    overflowY: "auto",
    maxHeight: "260px",
  },
  logItem: {
    lineHeight: "1.3",
    borderBottom: "1px dashed rgba(6, 182, 212, 0.08)",
    paddingBottom: "0.3rem",
  },
  crewGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "1rem",
    marginTop: "1rem",
  },
  crewCard: {
    background: "rgba(255, 255, 255, 0.02)",
    border: "1px solid rgba(255, 255, 255, 0.05)",
    borderRadius: "12px",
    padding: "1rem",
    display: "flex",
    flexDirection: "column",
    gap: "0.6rem",
  },
  crewAvatar: {
    fontSize: "1.8rem",
    marginBottom: "0.2rem",
  },
  crewName: {
    fontWeight: "600",
    fontSize: "0.85rem",
    color: "var(--text-primary)",
  },
  crewStatus: {
    fontSize: "0.7rem",
    color: "var(--accent-green)",
    display: "flex",
    alignItems: "center",
    gap: "0.3rem",
    fontWeight: "bold",
  },
  vitalDotGreen: {
    width: "6px",
    height: "6px",
    borderRadius: "50%",
    background: "var(--accent-green)",
    boxShadow: "var(--neon-glow-green)",
    display: "inline-block",
  },
  crewMetric: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "0.75rem",
    borderTop: "1px dashed rgba(255, 255, 255, 0.05)",
    paddingTop: "0.4rem",
    color: "var(--text-secondary)",
  },
};

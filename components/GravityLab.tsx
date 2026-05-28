"use client";

import React, { useState, useEffect, useRef } from "react";

export default function GravityLab() {
  const [velocity, setVelocity] = useState<number>(7.9); // km/s
  const [angle, setAngle] = useState<number>(45); // degrees
  const [altitude, setAltitude] = useState<number>(300); // km
  const [launchState, setLaunchState] = useState<"idle" | "launching" | "orbiting" | "crashed" | "escaped">("idle");
  const [statusMessage, setStatusMessage] = useState<string>("Listo para la ignición. Parámetros nominales.");
  const [logs, setLogs] = useState<string[]>([]);
  
  // Animation path reference for SVG drawing
  const [svgPath, setSvgPath] = useState<string>("");
  const [satellitePos, setSatellitePos] = useState<{ x: number; y: number }>({ x: 150, y: 55 });
  const animFrameId = useRef<number | null>(null);
  const timeRef = useRef<number>(0);

  // Earth center in SVG: (150, 150), Earth radius: 50 px
  const earthX = 150;
  const earthY = 150;
  const earthR = 50;

  const handleLaunch = () => {
    if (launchState === "launching" || launchState === "orbiting") {
      // Reset
      if (animFrameId.current) cancelAnimationFrame(animFrameId.current);
      setLaunchState("idle");
      setSvgPath("");
      setSatellitePos({ x: 150, y: 55 });
      setStatusMessage("Listo para la ignición. Parámetros nominales.");
      setLogs([]);
      return;
    }

    setLaunchState("launching");
    setLogs(["[T-0:00] IGNICIÓN: Motores principales activos.", "[T+0:02] Despegue confirmado."]);
    setStatusMessage("CÁLCULO DE TRAYECTORIA EN TIEMPO REAL...");

    let state: "crashed" | "orbiting" | "escaped" = "crashed";
    let message = "";
    let path = "";

    // Physics calculations (scaled for SVG rendering)
    const altitudeScale = altitude / 800; // 0 to 1
    const rStart = earthR + 15 + (altitudeScale * 40); // Starting radius in pixels
    
    if (velocity < 7.5) {
      // Suborbital crash
      state = "crashed";
      message = "FALLO EN ÓRBITA: Velocidad insuficiente. Reentrada atmosférica y colisión.";
      // SVG curve that loops back into Earth
      const endAngle = (angle * Math.PI) / 180 + Math.PI * 0.8;
      const endX = earthX + Math.cos(endAngle) * earthR;
      const endY = earthY + Math.sin(endAngle) * earthR;
      const ctrlX = earthX + Math.cos(angle * Math.PI / 180) * (rStart + 30);
      const ctrlY = earthY + Math.sin(angle * Math.PI / 180) * (rStart + 30);
      path = `M 150 ${150 - rStart} Q ${ctrlX} ${ctrlY} ${endX} ${endY}`;
    } else if (velocity >= 7.5 && velocity <= 11.0) {
      // Stable orbit
      state = "orbiting";
      message = "¡ÉXITO! Inserción orbital completada de manera estable.";
      // Ellipse centered at earthX, earthY
      const a = rStart; // semi-major
      const b = rStart * (1 - (11.0 - velocity) * 0.05); // eccentricity adjustment
      path = `M ${earthX} ${earthY - a} A ${a} ${b} 0 1 1 ${earthX - 0.1} ${earthY - a}`;
    } else {
      // Escape velocity
      state = "escaped";
      message = "VELOCIDAD DE ESCAPE SUPERADA: La sonda abandona el pozo gravitatorio de la Tierra.";
      // Hyperbolic path leaving the viewport
      const ctrlX = earthX + 180;
      const ctrlY = earthY - rStart - 100;
      path = `M 150 ${150 - rStart} Q ${ctrlX} ${ctrlY} 400 -50`;
    }

    setSvgPath(path);

    // Simulate flight progression
    let elapsed = 0;
    const duration = 2500; // ms
    const startT = performance.now();

    const animateFlight = (now: number) => {
      const delta = now - startT;
      const progress = Math.min(1, delta / duration);

      // Simple interpolation along the path to animate the shuttle
      if (progress < 1) {
        // Approximate point along path
        // For suborbital/escape: interpolate along SVG path
        // For orbit: calculate circular angle
        if (state === "orbiting") {
          const orbitAngle = progress * Math.PI * 2 - Math.PI / 2;
          const orbitR = rStart;
          setSatellitePos({
            x: earthX + Math.cos(orbitAngle) * orbitR,
            y: earthY + Math.sin(orbitAngle) * orbitR,
          });
        } else if (state === "crashed") {
          const orbitAngle = progress * Math.PI * 0.7 - Math.PI / 2;
          const currentR = rStart - (progress * (rStart - earthR));
          setSatellitePos({
            x: earthX + Math.cos(orbitAngle) * currentR,
            y: earthY - Math.sin(orbitAngle) * currentR,
          });
        } else {
          // Escaping path interpolation
          setSatellitePos({
            x: 150 + progress * 200,
            y: (150 - rStart) - progress * 150,
          });
        }

        if (progress > 0.3 && logs.length === 2) {
          setLogs((prev) => [...prev, `[T+0:45] Apogeo alcanzado: ${altitude} km.`]);
        }
        if (progress > 0.7 && logs.length === 3) {
          setLogs((prev) => [
            ...prev,
            state === "orbiting"
              ? `[T+1:20] Vector de velocidad acoplado. Orbitando a ${velocity} km/s.`
              : state === "crashed"
              ? "[T+1:20] ALERTA: Fuerza de fricción térmica crítica."
              : "[T+1:20] Escapando órbita de transferencia cuántica.",
          ]);
        }

        animFrameId.current = requestAnimationFrame(animateFlight);
      } else {
        // Finished path animation
        setLaunchState(state);
        setStatusMessage(message);
        setLogs((prev) => [
          ...prev,
          state === "orbiting"
            ? "[SISTEMA]: Telemetría nominal. Transmisor acoplado."
            : state === "crashed"
            ? "[CRÍTICO]: Impacto contra la superficie. Datos telemétricos cortados."
            : "[SISTEMA]: Trayectoria de espacio profundo confirmada.",
        ]);
        
        // If orbiting, start infinite orbit animation loop
        if (state === "orbiting") {
          timeRef.current = 0;
          const loopOrbit = () => {
            timeRef.current += 0.015;
            const orbitAngle = timeRef.current - Math.PI / 2;
            setSatellitePos({
              x: earthX + Math.cos(orbitAngle) * rStart,
              y: earthY + Math.sin(orbitAngle) * rStart,
            });
            animFrameId.current = requestAnimationFrame(loopOrbit);
          };
          animFrameId.current = requestAnimationFrame(loopOrbit);
        }
      }
    };

    animFrameId.current = requestAnimationFrame(animateFlight);
  };

  useEffect(() => {
    return () => {
      if (animFrameId.current) cancelAnimationFrame(animFrameId.current);
    };
  }, []);

  return (
    <div style={styles.container}>
      {/* Parameters Controls */}
      <div className="glass-panel" style={styles.controlsCard}>
        <h3 style={styles.sectionHeader}>PARÁMETROS DE LANZAMIENTO</h3>

        <div style={styles.sliderGroup}>
          <div style={styles.sliderHeader}>
            <span style={styles.sliderLabel}>VELOCIDAD INICIAL</span>
            <span className="telemetry-font" style={styles.sliderValue}>
              {velocity.toFixed(1)} km/s
            </span>
          </div>
          <input
            type="range"
            min="5.0"
            max="13.0"
            step="0.1"
            value={velocity}
            onChange={(e) => setVelocity(parseFloat(e.target.value))}
            style={styles.sliderInput}
            disabled={launchState === "launching" || launchState === "orbiting"}
          />
          <div style={styles.sliderRange}>
            <span>5.0 (Reentrada)</span>
            <span>11.2 (Escape)</span>
          </div>
        </div>

        <div style={styles.sliderGroup}>
          <div style={styles.sliderHeader}>
            <span style={styles.sliderLabel}>ALTITUD DE INYECCIÓN</span>
            <span className="telemetry-font" style={styles.sliderValue}>
              {altitude} km
            </span>
          </div>
          <input
            type="range"
            min="150"
            max="800"
            step="10"
            value={altitude}
            onChange={(e) => setAltitude(parseInt(e.target.value))}
            style={styles.sliderInput}
            disabled={launchState === "launching" || launchState === "orbiting"}
          />
          <div style={styles.sliderRange}>
            <span>150 km (Baja)</span>
            <span>800 km (Alta)</span>
          </div>
        </div>

        <div style={styles.sliderGroup}>
          <div style={styles.sliderHeader}>
            <span style={styles.sliderLabel}>ÁNGULO DE INCLINACIÓN</span>
            <span className="telemetry-font" style={styles.sliderValue}>
              {angle}°
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="90"
            value={angle}
            onChange={(e) => setAngle(parseInt(e.target.value))}
            style={styles.sliderInput}
            disabled={launchState === "launching" || launchState === "orbiting"}
          />
          <div style={styles.sliderRange}>
            <span>0° (Horizontal)</span>
            <span>90° (Cénit)</span>
          </div>
        </div>

        {/* Diagnostic calculations box */}
        <div style={styles.diagnosticBox}>
          <div style={styles.diagRow}>
            <span style={styles.diagLabel}>VELOCIDAD DE ESCAPE REQUERIDA</span>
            <span className="telemetry-font" style={styles.diagVal}>
              11.2 km/s
            </span>
          </div>
          <div style={styles.diagRow}>
            <span style={styles.diagLabel}>PRIMERA VELOCIDAD CÓSMICA</span>
            <span className="telemetry-font" style={styles.diagVal}>
              7.9 km/s
            </span>
          </div>
          <div style={styles.diagRow}>
            <span style={styles.diagLabel}>ESTADO DEL MOTOR</span>
            <span
              className="telemetry-font"
              style={{
                ...styles.diagVal,
                color: launchState === "idle" ? "var(--accent-green)" : "var(--accent-cyan)",
              }}
            >
              {launchState === "idle" ? "NOMINAL [LISTO]" : "ACTIVO [PROPULSOR]"}
            </span>
          </div>
        </div>

        <button
          className="cyber-button"
          onClick={handleLaunch}
          style={{
            ...styles.launchButton,
            background:
              launchState === "launching" || launchState === "orbiting"
                ? "linear-gradient(135deg, rgba(239, 68, 68, 0.2) 0%, rgba(249, 115, 22, 0.2) 100%)"
                : "linear-gradient(135deg, rgba(168, 85, 247, 0.2) 0%, rgba(6, 182, 212, 0.2) 100%)",
            borderColor: launchState === "launching" || launchState === "orbiting" ? "var(--accent-red)" : "var(--accent-nebula)",
          }}
        >
          {launchState === "launching" || launchState === "orbiting" ? "ABORTAR / REINICIAR" : "IGNICIÓN - LANZAMIENTO"}
        </button>
      </div>

      {/* Trajectory Simulation Visualizer (SVG) */}
      <div className="glass-panel" style={styles.visualizerCard}>
        <div style={styles.visualizerHeader}>
          <div style={styles.cardHeaderIndicator} />
          <h3 style={styles.cardTitle}>SIMULACIÓN TRAYECTORIA NEWTONIANA</h3>
        </div>

        <div style={styles.canvasContainer}>
          <svg style={styles.svgCanvas} viewBox="0 0 300 300">
            {/* Space Grid Background */}
            <defs>
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />

            {/* Orbit paths */}
            {/* Atmospheric boundaries */}
            <circle cx={earthX} cy={earthY} r={earthR + 15} fill="none" stroke="rgba(6, 182, 212, 0.1)" strokeDasharray="3 3" />
            <text x={earthX} y={earthY - earthR - 18} fill="rgba(6, 182, 212, 0.3)" fontSize="6" textAnchor="middle">
              LÍMITE ATMOSFÉRICO (KÁRMÁN)
            </text>

            {/* Earth rendering */}
            <circle
              cx={earthX}
              cy={earthY}
              r={earthR}
              fill="url(#earthGrad)"
              stroke="rgba(6, 182, 212, 0.3)"
              strokeWidth="1.5"
            />
            {/* Earth gradients */}
            <defs>
              <radialGradient id="earthGrad" cx="30%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="60%" stopColor="#1e3a8a" />
                <stop offset="100%" stopColor="#0f172a" />
              </radialGradient>
            </defs>

            {/* Dynamic Calculated Trajectory Path */}
            {svgPath && (
              <path
                d={svgPath}
                fill="none"
                stroke="var(--accent-cyan)"
                strokeWidth="1.5"
                strokeDasharray="4 2"
                style={styles.trajectoryLine}
              />
            )}

            {/* Projectile/Satellite */}
            {launchState !== "idle" && (
              <g transform={`translate(${satellitePos.x}, ${satellitePos.y})`}>
                {/* Glowing engine flame */}
                {launchState === "launching" && (
                  <circle cx="0" cy="5" r="4" fill="var(--accent-orange)" opacity="0.8" />
                )}
                {/* Satellite Body */}
                <circle cx="0" cy="0" r="3.5" fill="#fff" />
                <line x1="-5" y1="0" x2="5" y2="0" stroke="var(--accent-cyan)" strokeWidth="1" />
              </g>
            )}
          </svg>

          {/* Real-time status display */}
          <div style={styles.consoleBox}>
            <span style={styles.consoleTitle}>TELEMETRÍA EN TIEMPO REAL:</span>
            <p
              className="telemetry-font"
              style={{
                ...styles.consoleText,
                color:
                  launchState === "crashed"
                    ? "var(--accent-red)"
                    : launchState === "orbiting"
                    ? "var(--accent-green)"
                    : launchState === "escaped"
                    ? "var(--accent-orange)"
                    : "var(--accent-cyan)",
              }}
            >
              {statusMessage}
            </p>

            <div style={styles.consoleLogs}>
              {logs.map((log, i) => (
                <div key={i} className="telemetry-font" style={styles.consoleLogItem}>
                  {log}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: "grid",
    gridTemplateColumns: "1fr 1.5fr",
    gap: "1.5rem",
    width: "100%",
  },
  controlsCard: {
    padding: "1.5rem",
    display: "flex",
    flexDirection: "column",
    gap: "1.25rem",
  },
  sectionHeader: {
    fontSize: "0.85rem",
    color: "var(--text-muted)",
    letterSpacing: "0.1em",
    fontWeight: "bold",
    borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
    paddingBottom: "0.5rem",
  },
  sliderGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "0.4rem",
  },
  sliderHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  sliderLabel: {
    fontSize: "0.7rem",
    color: "var(--text-secondary)",
    fontWeight: "bold",
    letterSpacing: "0.05em",
  },
  sliderValue: {
    fontSize: "0.85rem",
    color: "var(--accent-cyan)",
    fontWeight: "bold",
  },
  sliderInput: {
    width: "100%",
    background: "rgba(255, 255, 255, 0.05)",
    height: "5px",
    borderRadius: "3px",
    outline: "none",
    cursor: "pointer",
  },
  sliderRange: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "0.6rem",
    color: "var(--text-muted)",
  },
  diagnosticBox: {
    background: "rgba(0, 0, 0, 0.25)",
    border: "1px solid rgba(255, 255, 255, 0.05)",
    borderRadius: "10px",
    padding: "0.8rem",
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
  },
  diagRow: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "0.65rem",
  },
  diagLabel: {
    color: "var(--text-muted)",
    fontWeight: "600",
  },
  diagVal: {
    color: "var(--text-secondary)",
    fontWeight: "bold",
  },
  launchButton: {
    width: "100%",
    padding: "0.8rem",
    fontWeight: "bold",
    fontSize: "0.9rem",
    marginTop: "0.5rem",
  },
  visualizerCard: {
    padding: "1.5rem",
    display: "flex",
    flexDirection: "column",
  },
  visualizerHeader: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
    paddingBottom: "0.75rem",
    marginBottom: "1rem",
  },
  cardHeaderIndicator: {
    width: "8px",
    height: "8px",
    borderRadius: "50%",
    background: "var(--accent-cyan)",
    boxShadow: "0 0 8px var(--accent-cyan)",
  },
  cardTitle: {
    fontSize: "0.9rem",
    fontWeight: "600",
    letterSpacing: "0.08em",
    color: "var(--text-secondary)",
  },
  canvasContainer: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  svgCanvas: {
    background: "#03030a",
    border: "1px solid rgba(255, 255, 255, 0.05)",
    borderRadius: "12px",
    width: "100%",
    maxHeight: "300px",
  },
  trajectoryLine: {
    strokeDasharray: "4, 2",
  },
  consoleBox: {
    background: "rgba(0, 0, 0, 0.4)",
    border: "1px solid rgba(255, 255, 255, 0.05)",
    borderRadius: "10px",
    padding: "1rem",
    display: "flex",
    flexDirection: "column",
    gap: "0.4rem",
  },
  consoleTitle: {
    fontSize: "0.65rem",
    color: "var(--text-muted)",
    letterSpacing: "0.08em",
    fontWeight: "bold",
  },
  consoleText: {
    fontSize: "0.9rem",
    fontWeight: "bold",
  },
  consoleLogs: {
    marginTop: "0.5rem",
    display: "flex",
    flexDirection: "column",
    gap: "0.25rem",
  },
  consoleLogItem: {
    fontSize: "0.7rem",
    color: "var(--text-secondary)",
    opacity: 0.8,
  },
};

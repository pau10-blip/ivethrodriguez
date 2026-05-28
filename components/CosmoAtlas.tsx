"use client";

import React, { useState } from "react";

interface CelestialBody {
  id: string;
  name: string;
  type: string;
  distance: string;
  mass: string;
  radius: string;
  gravity: string;
  temp: string;
  atmosphere: string[];
  description: string;
  colorGrad: string;
  shadowColor: string;
  hasRings?: boolean;
}

const CELESTIAL_DATABASE: CelestialBody[] = [
  {
    id: "proxima-b",
    name: "PRÓXIMA CENTAURI B",
    type: "Exoplaneta Terrestre (Zona Habitable)",
    distance: "4.24 Años Luz",
    mass: "1.17 Masas Terrestres",
    radius: "1.03 Radios Terrestres",
    gravity: "1.09 g (9.8 m/s²)",
    temp: "-39 °C (Promedio)",
    atmosphere: ["Nitrógeno (N₂): 74%", "Dióxido de Carbono (CO₂): 18%", "Argón (Ar): 6%", "Otros: 2%"],
    description: "Un exoplaneta rocoso que orbita dentro de la zona habitable de la enana roja Próxima Centauri. Se especula que podría albergar agua líquida en su superficie si posee una atmósfera protectora lo suficientemente densa, aunque está expuesto a intensas llamaradas estelares.",
    colorGrad: "linear-gradient(135deg, #1e3a8a 0%, #3b82f6 50%, #10b981 100%)",
    shadowColor: "rgba(59, 130, 246, 0.4)",
  },
  {
    id: "kepler-22b",
    name: "KEPLER-22B",
    type: "Mundo Océano / Súper-Tierra",
    distance: "635 Años Luz",
    mass: "8.3 Masas Terrestres",
    radius: "2.4 Radios Terrestres",
    gravity: "1.44 g",
    temp: "22 °C (Templado)",
    atmosphere: ["Vapor de Agua (H₂O): 85%", "Helio (He): 10%", "Metano (CH₄): 4%", "Otros: 1%"],
    description: "Es el primer exoplaneta descubierto por la misión Kepler en orbitar la zona habitable de una estrella similar a nuestro Sol. Sus dimensiones sugieren que es un 'mundo acuático' con un océano global extremadamente profundo cubriendo su manto rocoso, bajo una densa capa de nubes húmedas.",
    colorGrad: "linear-gradient(135deg, #0891b2 0%, #06b6d4 40%, #0369a1 100%)",
    shadowColor: "rgba(6, 182, 212, 0.4)",
    hasRings: true,
  },
  {
    id: "gliese-581g",
    name: "GLIESE 581G",
    type: "Súper-Tierra Gélida",
    distance: "20.3 Años Luz",
    mass: "3.1 Masas Terrestres",
    radius: "1.4 Radios Terrestres",
    gravity: "1.20 g",
    temp: "-12 °C",
    atmosphere: ["Nitrógeno (N₂): 62%", "Metano (CH₄): 18%", "Dióxido de Carbono (CO₂): 15%", "Otros: 5%"],
    description: "Apodado originalmente 'Zarmina', este exoplaneta orbita cerca del borde interno de la zona de habitabilidad de la enana roja Gliese 581. Tiene acoplamiento de marea, por lo que una de sus caras siempre da a su estrella, creando una franja templada perpetua entre el desierto helado y el desierto diurno.",
    colorGrad: "linear-gradient(135deg, #4b5563 0%, #9ca3af 50%, #475569 100%)",
    shadowColor: "rgba(156, 163, 175, 0.3)",
  },
  {
    id: "sagittarius-a",
    name: "SAGITARIO A*",
    type: "Agujero Negro Supermasivo",
    distance: "26,673 Años Luz",
    mass: "4.15 Millones de Soles",
    radius: "12 Millones de Kilómetros",
    gravity: "Singularidad (Extrema)",
    temp: "-273.15 °C (Singularidad)",
    atmosphere: ["No posee atmósfera", "Esfera de fotones activa", "Disco de acreción de plasma"],
    description: "El coloso gravitacional en el centro de nuestra galaxia, la Vía Láctea. Un abismo espaciotemporal masivo rodeado por un disco incandescente supercalentado de gas orbitando a velocidades relativistas y distorsionando el tiempo y la luz a su paso según la relatividad general.",
    colorGrad: "radial-gradient(circle, #000000 60%, #ea580c 85%, #f97316 100%)",
    shadowColor: "rgba(249, 115, 22, 0.5)",
    hasRings: true,
  },
];

export default function CosmoAtlas() {
  const [selectedBody, setSelectedBody] = useState<CelestialBody>(CELESTIAL_DATABASE[0]);

  return (
    <div style={styles.container}>
      {/* Left Column: Planetary List Selector */}
      <div className="glass-panel" style={styles.selectorCard}>
        <h3 style={styles.sectionHeader}>CATÁLOGO DE CUERPOS CELESTES</h3>
        <div style={styles.bodyList}>
          {CELESTIAL_DATABASE.map((body) => {
            const isActive = body.id === selectedBody.id;
            return (
              <button
                key={body.id}
                style={{
                  ...styles.selectorButton,
                  borderColor: isActive ? "var(--accent-nebula)" : "rgba(255, 255, 255, 0.05)",
                  background: isActive ? "rgba(168, 85, 247, 0.08)" : "transparent",
                  color: isActive ? "var(--text-primary)" : "var(--text-secondary)",
                }}
                onClick={() => setSelectedBody(body)}
              >
                <div style={styles.selectorItemInfo}>
                  <span className="telemetry-font" style={styles.selectorName}>
                    {body.name}
                  </span>
                  <span style={styles.selectorType}>{body.type}</span>
                </div>
                <span className="telemetry-font" style={styles.selectorDistance}>
                  {body.distance}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Column: Visual render and details */}
      <div className="glass-panel" style={styles.detailCard}>
        {/* Render area */}
        <div style={styles.renderArea}>
          <div style={styles.starFieldBg} />
          
          {/* Planet sphere */}
          <div
            style={{
              ...styles.planetSphere,
              background: selectedBody.colorGrad,
              boxShadow: `inset -20px -20px 50px rgba(0, 0, 0, 0.9), 0 0 40px ${selectedBody.shadowColor}`,
              animation: selectedBody.id === "sagittarius-a" ? "none" : "spin-slow 20s infinite linear",
            }}
          >
            {/* Specular highlights to simulate gases or reflections */}
            {selectedBody.id !== "sagittarius-a" && <div style={styles.atmosphereGlow} />}
            
            {/* Ring simulation */}
            {selectedBody.hasRings && (
              <div
                style={{
                  ...styles.planetaryRing,
                  borderColor: selectedBody.id === "sagittarius-a" ? "var(--accent-orange)" : "rgba(255, 255, 255, 0.15)",
                  boxShadow: selectedBody.id === "sagittarius-a" ? "0 0 25px var(--accent-orange)" : "none",
                }}
              />
            )}

            {/* Black hole event horizon core */}
            {selectedBody.id === "sagittarius-a" && <div style={styles.blackHoleCore} />}
          </div>

          <div style={styles.renderLabel}>
            <span className="telemetry-font">REPRODUCCIÓN HOLOGRÁFICA // VISTA TELESCÓPICA</span>
          </div>
        </div>

        {/* Text Specs */}
        <div style={styles.specsArea}>
          <div style={styles.specsHeader}>
            <h2 className="cyber-title" style={styles.specsTitle}>
              {selectedBody.name}
            </h2>
            <span style={styles.specsSubtitle}>{selectedBody.type}</span>
          </div>

          <p style={styles.descriptionText}>{selectedBody.description}</p>

          <div style={styles.specsTable}>
            {/* Specs Grid */}
            <div style={styles.tableRow}>
              <span style={styles.tableLabel}>DISTANCIA DE LA TIERRA</span>
              <span className="telemetry-font" style={styles.tableValue}>
                {selectedBody.distance}
              </span>
            </div>
            <div style={styles.tableRow}>
              <span style={styles.tableLabel}>MASA ESTIMADA</span>
              <span className="telemetry-font" style={styles.tableValue}>
                {selectedBody.mass}
              </span>
            </div>
            <div style={styles.tableRow}>
              <span style={styles.tableLabel}>RADIO MEDIO</span>
              <span className="telemetry-font" style={styles.tableValue}>
                {selectedBody.radius}
              </span>
            </div>
            <div style={styles.tableRow}>
              <span style={styles.tableLabel}>GRAVEDAD SUPERFICIAL</span>
              <span className="telemetry-font" style={styles.tableValue}>
                {selectedBody.gravity}
              </span>
            </div>
            <div style={styles.tableRow}>
              <span style={styles.tableLabel}>TEMPERATURA SUPERFICIAL</span>
              <span className="telemetry-font" style={styles.tableValue}>
                {selectedBody.temp}
              </span>
            </div>
          </div>

          {/* Atmosphere Specs */}
          <div style={styles.atmosphereSection}>
            <span style={styles.tableLabel}>COMPOSICIÓN DE LA ATMÓSFERA</span>
            <div style={styles.atmosphereBadges}>
              {selectedBody.atmosphere.map((gas, i) => (
                <span key={i} className="telemetry-font" style={styles.gasBadge}>
                  {gas}
                </span>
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
    gridTemplateColumns: "1fr 2fr",
    gap: "1.5rem",
    width: "100%",
  },
  selectorCard: {
    padding: "1.5rem",
    display: "flex",
    flexDirection: "column",
    gap: "1.2rem",
    background: "rgba(10, 10, 24, 0.4)",
  },
  sectionHeader: {
    fontSize: "0.85rem",
    color: "var(--text-muted)",
    letterSpacing: "0.1em",
    fontWeight: "bold",
    borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
    paddingBottom: "0.5rem",
  },
  bodyList: {
    display: "flex",
    flexDirection: "column",
    gap: "0.75rem",
  },
  selectorButton: {
    border: "1px solid",
    borderRadius: "10px",
    padding: "1rem",
    cursor: "pointer",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    transition: "all 0.25s ease",
    textAlign: "left",
  },
  selectorItemInfo: {
    display: "flex",
    flexDirection: "column",
    gap: "0.25rem",
  },
  selectorName: {
    fontSize: "0.95rem",
    fontWeight: "bold",
    letterSpacing: "0.02em",
  },
  selectorType: {
    fontSize: "0.7rem",
    color: "var(--text-muted)",
  },
  selectorDistance: {
    fontSize: "0.8rem",
    color: "var(--accent-cyan)",
  },
  detailCard: {
    display: "grid",
    gridTemplateColumns: "1fr 1.2fr",
    overflow: "hidden",
  },
  renderArea: {
    background: "#020208",
    position: "relative",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRight: "1px solid var(--space-border)",
    minHeight: "400px",
  },
  starFieldBg: {
    position: "absolute",
    width: "100%",
    height: "100%",
    backgroundImage: `
      radial-gradient(circle, #fff 1px, transparent 1px),
      radial-gradient(circle, #fff 1px, transparent 1px)
    `,
    backgroundSize: "40px 40px, 80px 80px",
    backgroundPosition: "0 0, 20px 20px",
    opacity: 0.15,
  },
  planetSphere: {
    width: "180px",
    height: "180px",
    borderRadius: "50%",
    position: "relative",
    zIndex: 3,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  atmosphereGlow: {
    position: "absolute",
    width: "100%",
    height: "100%",
    borderRadius: "50%",
    boxShadow: "inset 10px 10px 30px rgba(255, 255, 255, 0.4)",
    pointerEvents: "none",
  },
  planetaryRing: {
    position: "absolute",
    width: "270px",
    height: "35px",
    border: "8px solid",
    borderRadius: "50%",
    transform: "rotate(-15deg)",
    zIndex: -1,
  },
  blackHoleCore: {
    position: "absolute",
    width: "120px",
    height: "120px",
    borderRadius: "50%",
    background: "#000000",
    boxShadow: "0 0 20px rgba(0, 0, 0, 1)",
    zIndex: 5,
  },
  renderLabel: {
    position: "absolute",
    bottom: "1rem",
    fontSize: "0.65rem",
    color: "var(--text-muted)",
    letterSpacing: "0.15em",
  },
  specsArea: {
    padding: "1.5rem",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    gap: "1rem",
  },
  specsHeader: {
    display: "flex",
    flexDirection: "column",
    gap: "0.2rem",
    borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
    paddingBottom: "0.75rem",
  },
  specsTitle: {
    fontSize: "1.6rem",
  },
  specsSubtitle: {
    fontSize: "0.8rem",
    color: "var(--accent-cyan)",
    fontWeight: "600",
    letterSpacing: "0.05em",
  },
  descriptionText: {
    fontSize: "0.85rem",
    lineHeight: "1.5",
    color: "var(--text-secondary)",
  },
  specsTable: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
  },
  tableRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0.5rem 0",
    borderBottom: "1px dashed rgba(255, 255, 255, 0.05)",
  },
  tableLabel: {
    fontSize: "0.7rem",
    color: "var(--text-muted)",
    fontWeight: "bold",
    letterSpacing: "0.05em",
  },
  tableValue: {
    fontSize: "0.85rem",
    fontWeight: "600",
  },
  atmosphereSection: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
  },
  atmosphereBadges: {
    display: "flex",
    flexWrap: "wrap",
    gap: "0.5rem",
  },
  gasBadge: {
    fontSize: "0.7rem",
    background: "rgba(255, 255, 255, 0.03)",
    border: "1px solid rgba(255, 255, 255, 0.08)",
    padding: "0.3rem 0.6rem",
    borderRadius: "6px",
    color: "var(--text-secondary)",
  },
};

import React from "react";

export default function BrandStory() {
  return (
    <div style={styles.container}>
      {/* Hero Narrative */}
      <section style={styles.heroSection}>
        <div style={styles.heroContent}>
          <span className="vintage-badge teal" style={styles.badge}>NUESTRA ESENCIA</span>
          <h2 className="serif-title" style={styles.title}>
            Curaduría de Archivo con Alma Retro y Actitud Moderna
          </h2>
          <p style={styles.paragraph}>
            En <strong>PAU VINTAGE</strong> creemos que la moda no es algo efímero; es una historia
            que se vuelve a contar. Seleccionamos rigurosamente cada prenda de las décadas de los 70, 80, 90 y 2000,
            buscando no solo autenticidad, sino esa vibra cool, femenina y moderna que te hace destacar hoy en día.
          </p>
          <p style={styles.paragraph}>
            Nuestra fundadora, <strong>Pau</strong>, viaja y explora mercados de archivo para rescatar gemas de diseño,
            siluetas únicas y textiles de alta calidad que ya no se fabrican. Cada costura tiene un pasado, y tu estilo es su futuro.
          </p>
        </div>
        <div style={styles.heroImageContainer} className="animate-float">
          <div style={styles.decorativeFrame}>
            <div style={styles.mockImage}>
              <span style={styles.imageIcon}>✨</span>
              <p style={styles.imageText}>PAU VINTAGE // ARCHIVE '26</p>
            </div>
          </div>
        </div>
      </section>

      {/* Manifesto / Values */}
      <section style={styles.manifestoSection}>
        <div className="vintage-ornament">
          <div className="vintage-ornament-dot"></div>
        </div>
        <h3 className="serif-title" style={styles.manifestoHeading}>El Manifiesto Pau</h3>
        <p className="italic-subtitle" style={styles.manifestoSub}>"Viste con conciencia, destaca con carácter"</p>
        
        <div style={styles.grid}>
          <div className="vintage-card" style={styles.card}>
            <div style={styles.cardHeader}>
              <span style={styles.cardIcon}>🌿</span>
              <h4 style={styles.cardTitle}>Sostenibilidad Radical</h4>
            </div>
            <p style={styles.cardText}>
              La prenda más ecológica es la que ya existe. Al elegir ropa vintage, disminuyes la demanda de fast-fashion y reduces drásticamente la huella de carbono, agua y residuos textiles en el planeta.
            </p>
          </div>

          <div className="vintage-card" style={styles.card}>
            <div style={styles.cardHeader}>
              <span style={styles.cardIcon}>💎</span>
              <h4 style={styles.cardTitle}>Autenticidad & Calidad</h4>
            </div>
            <p style={styles.cardText}>
              Basta de telas sintéticas delgadas y costuras que se deshacen en la primera lavada. La ropa del siglo pasado fue confeccionada para durar generaciones, con fibras naturales de alta resistencia.
            </p>
          </div>

          <div className="vintage-card" style={styles.card}>
            <div style={styles.cardHeader}>
              <span style={styles.cardIcon}>⚡</span>
              <h4 style={styles.cardTitle}>Identidad Sin Copias</h4>
            </div>
            <p style={styles.cardText}>
              En un mundo de uniformes producidos en masa, lucir una pieza vintage curada garantiza que nadie más llevará tu mismo look en la habitación. Tu estilo es verdaderamente único e irrepetible.
            </p>
          </div>
        </div>
      </section>

      {/* Care Guide Banner */}
      <section className="vintage-card" style={styles.careBanner}>
        <div style={styles.careContent}>
          <h4 className="serif-title" style={styles.careTitle}>Cómo Cuidar tus Tesoros de Archivo</h4>
          <p style={styles.careText}>
            Lava a mano o en ciclos delicados con agua fría, evita las secadoras calientes y almacena en perchas acolchadas. Tus prendas vintage te lo agradecerán durando otra eternidad.
          </p>
        </div>
        <div style={styles.careAccent} />
      </section>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: "flex",
    flexDirection: "column",
    gap: "3rem",
    width: "100%",
  },
  heroSection: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "2.5rem",
    alignItems: "center",
    padding: "1rem 0",
  },
  heroContent: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "1.2rem",
  },
  badge: {
    marginBottom: "0.5rem",
  },
  title: {
    fontSize: "2.2rem",
    lineHeight: "1.2",
    color: "var(--bg-dark)",
  },
  paragraph: {
    fontSize: "1rem",
    lineHeight: "1.6",
    color: "var(--text-muted)",
  },
  heroImageContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  decorativeFrame: {
    border: "2px solid var(--clay-brown)",
    padding: "1rem",
    borderRadius: "20px",
    background: "rgba(226, 215, 167, 0.25)",
    boxShadow: "var(--shadow-medium)",
    width: "100%",
    maxWidth: "380px",
  },
  mockImage: {
    aspectRatio: "4/5",
    borderRadius: "12px",
    background: "linear-gradient(135deg, var(--clay-brown) 0%, var(--warm-peach) 50%, var(--soft-cream) 100%)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    color: "#ffffff",
    padding: "2rem",
    textAlign: "center",
    boxShadow: "inset 0 0 40px rgba(0,0,0,0.15)",
  },
  imageIcon: {
    fontSize: "3rem",
    marginBottom: "1rem",
    filter: "drop-shadow(0 2px 5px rgba(0,0,0,0.1))",
  },
  imageText: {
    fontFamily: "var(--font-sans)",
    fontSize: "0.85rem",
    fontWeight: "bold",
    letterSpacing: "0.15em",
  },
  manifestoSection: {
    textAlign: "center",
    padding: "1.5rem 0",
  },
  manifestoHeading: {
    fontSize: "2rem",
    marginBottom: "0.5rem",
  },
  manifestoSub: {
    fontSize: "1.1rem",
    marginBottom: "2.5rem",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "2rem",
    textAlign: "left",
  },
  card: {
    padding: "2rem",
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  cardHeader: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
  },
  cardIcon: {
    fontSize: "1.5rem",
  },
  cardTitle: {
    fontFamily: "var(--font-serif)",
    fontSize: "1.25rem",
    fontWeight: "600",
    color: "var(--bg-dark)",
  },
  cardText: {
    fontSize: "0.92rem",
    lineHeight: "1.6",
    color: "var(--text-muted)",
  },
  careBanner: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "2.5rem",
    background: "var(--bg-secondary)",
    borderLeft: "5px solid var(--muted-teal)",
    gap: "2rem",
    position: "relative",
    overflow: "hidden",
  },
  careContent: {
    flex: 1,
    zIndex: 2,
  },
  careTitle: {
    fontSize: "1.4rem",
    marginBottom: "0.5rem",
    color: "var(--bg-dark)",
  },
  careText: {
    fontSize: "0.95rem",
    lineHeight: "1.5",
    color: "var(--text-muted)",
  },
  careAccent: {
    position: "absolute",
    right: "-40px",
    bottom: "-40px",
    width: "160px",
    height: "160px",
    borderRadius: "50%",
    background: "rgba(113, 159, 157, 0.1)",
    zIndex: 1,
  },
};

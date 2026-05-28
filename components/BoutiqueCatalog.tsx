import React, { useState } from "react";

export interface VintageProduct {
  id: string;
  name: string;
  category: "vestidos" | "abrigos" | "tops" | "accesorios";
  decade: "70s" | "80s" | "90s" | "Y2K";
  price: number;
  condition: "Excelente" | "Como Nuevo" | "Muy Bueno";
  history: string;
  material: string;
  colorHex: string;
  colorName: string;
  imageIcon: string;
}

export const VINTAGE_PRODUCTS: VintageProduct[] = [
  {
    id: "prod-1",
    name: "Vestido Lino Silvestre",
    category: "vestidos",
    decade: "70s",
    price: 89,
    condition: "Excelente",
    history: "Rescatado en un pequeño mercado cerca de Lyon, Francia. Confeccionado enteramente a mano con encajes de hilo y botones de madera orgánica.",
    material: "100% Lino Orgánico y Algodón",
    colorHex: "#A36B57",
    colorName: "Marrón Arcilla",
    imageIcon: "🌸",
  },
  {
    id: "prod-2",
    name: "Chaqueta Tweed Aristócrata",
    category: "abrigos",
    decade: "80s",
    price: 120,
    condition: "Como Nuevo",
    history: "Una pieza de sastre impecable que evoca la era del 'power-dressing' ochentero. Hombreras sutiles integradas y botones dorados grabados.",
    material: "Lana virgen y Forro de Seda",
    colorHex: "#DEC582",
    colorName: "Beige Mostaza",
    imageIcon: "🧥",
  },
  {
    id: "prod-3",
    name: "Camisa Seda Minimalista",
    category: "tops",
    decade: "90s",
    price: 65,
    condition: "Excelente",
    history: "El epítome del chic de los noventa. Corte oversize fluido que cae con gracia. Perfecta para un estilo andrógino y refinado.",
    material: "100% Seda Pura Italiana",
    colorHex: "#E2D7A7",
    colorName: "Crema Suave",
    imageIcon: "👔",
  },
  {
    id: "prod-4",
    name: "Top Corsé Satén Retro",
    category: "tops",
    decade: "Y2K",
    price: 55,
    condition: "Como Nuevo",
    history: "Corsé vintage de principios del 2000. Detalles de encaje negro en los bordes y copas estructuradas que realzan la figura.",
    material: "Satén de Acetato y Nylon",
    colorHex: "#E0A26E",
    colorName: "Durazno Cálido",
    imageIcon: "🌹",
  },
  {
    id: "prod-5",
    name: "Trench de Cuero Nappa",
    category: "abrigos",
    decade: "90s",
    price: 145,
    condition: "Muy Bueno",
    history: "Abrigo cruzado largo de cuero premium ultra suave. Pátina natural única que solo el paso de las décadas le puede otorgar.",
    material: "100% Cuero Nappa Genuino",
    colorHex: "#A36B57",
    colorName: "Marrón Arcilla",
    imageIcon: "🧥",
  },
  {
    id: "prod-6",
    name: "Lentes de Sol Retro Cat-Eye",
    category: "accesorios",
    decade: "70s",
    price: 35,
    condition: "Excelente",
    history: "Montura gruesa tallada a mano con micas en degradé ámbar. Un accesorio icónico digno de una estrella de cine clásica.",
    material: "Acetato de Celulosa de Archivo",
    colorHex: "#719F9D",
    colorName: "Verde Azulado Apagado",
    imageIcon: "🕶️",
  },
  {
    id: "prod-7",
    name: "Bolso Baguette Cuero Labrado",
    category: "accesorios",
    decade: "Y2K",
    price: 78,
    condition: "Excelente",
    history: "Bolso de hombro estilo baguette con textura de cocodrilo y herrajes plateados vintage. El accesorio icónico definitivo de la era pop del 2000.",
    material: "Cuero Vacuno Labrado",
    colorHex: "#597E8A",
    colorName: "Azul Grisáceo",
    imageIcon: "👜",
  },
  {
    id: "prod-8",
    name: "Falda Plisada de Lana Tartán",
    category: "vestidos",
    decade: "80s",
    price: 72,
    condition: "Excelente",
    history: "Falda plisada de lana tejida escocesa auténtica. El patrón de colores otoñales complementa perfecto cualquier bota de caña alta.",
    material: "100% Lana Pura Hilada",
    colorHex: "#DEC582",
    colorName: "Beige Mostaza",
    imageIcon: "👗",
  },
];

interface BoutiqueCatalogProps {
  onAddToMixer?: (product: VintageProduct) => void;
}

export default function BoutiqueCatalog({ onAddToMixer }: BoutiqueCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("todos");
  const [selectedDecade, setSelectedDecade] = useState<string>("todos");
  const [activeModalProduct, setActiveModalProduct] = useState<VintageProduct | null>(null);

  const filteredProducts = VINTAGE_PRODUCTS.filter((prod) => {
    const matchCat = selectedCategory === "todos" || prod.category === selectedCategory;
    const matchDecade = selectedDecade === "todos" || prod.decade === selectedDecade;
    return matchCat && matchDecade;
  });

  return (
    <div style={styles.container}>
      {/* Title block */}
      <div style={styles.headerBlock}>
        <h2 className="serif-title" style={styles.mainTitle}>La Colección Curada</h2>
        <p className="italic-subtitle" style={styles.subTitle}>Piezas únicas que esperan contar tu historia</p>
      </div>

      {/* Interactive Filters Panel */}
      <div className="vintage-card" style={styles.filtersCard}>
        <div style={styles.filterSection}>
          <span style={styles.filterLabel}>Categoría:</span>
          <div style={styles.filterButtonGroup}>
            {["todos", "vestidos", "abrigos", "tops", "accesorios"].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  ...styles.filterBtn,
                  backgroundColor: selectedCategory === cat ? "var(--clay-brown)" : "transparent",
                  color: selectedCategory === cat ? "#ffffff" : "var(--text-muted)",
                  borderColor: selectedCategory === cat ? "var(--clay-brown)" : "var(--border-light)",
                }}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div style={styles.filterSection}>
          <span style={styles.filterLabel}>Década / Era:</span>
          <div style={styles.filterButtonGroup}>
            {["todos", "70s", "80s", "90s", "Y2K"].map((dec) => (
              <button
                key={dec}
                onClick={() => setSelectedDecade(dec)}
                style={{
                  ...styles.filterBtn,
                  backgroundColor: selectedDecade === dec ? "var(--grey-blue)" : "transparent",
                  color: selectedDecade === dec ? "#ffffff" : "var(--text-muted)",
                  borderColor: selectedDecade === dec ? "var(--grey-blue)" : "var(--border-light)",
                }}
              >
                {dec === "todos" ? "Todas" : dec}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid view */}
      <div style={styles.productGrid}>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div
              key={product.id}
              className="vintage-card"
              style={styles.productCard}
              onClick={() => setActiveModalProduct(product)}
            >
              {/* Product Visual Container */}
              <div
                style={{
                  ...styles.imageContainer,
                  background: `linear-gradient(135deg, ${product.colorHex}22 0%, ${product.colorHex}55 100%)`,
                }}
              >
                <span style={styles.productIcon}>{product.imageIcon}</span>
                <span className="vintage-badge teal" style={styles.decadeTag}>
                  {product.decade}
                </span>
                <span style={styles.conditionTag} className="vintage-badge">
                  {product.condition}
                </span>
              </div>

              {/* Product Info */}
              <div style={styles.cardInfo}>
                <h3 className="serif-title" style={styles.productName}>
                  {product.name}
                </h3>
                <div style={styles.materialText}>{product.material}</div>
                <div style={styles.priceRow}>
                  <span style={styles.priceVal}>${product.price} USD</span>
                  <div style={styles.colorDotContainer}>
                    <div
                      style={{
                        ...styles.colorDot,
                        backgroundColor: product.colorHex,
                      }}
                      title={product.colorName}
                    />
                    <span style={styles.colorLabel}>{product.colorName}</span>
                  </div>
                </div>

                <div style={styles.actionsRow} onClick={(e) => e.stopPropagation()}>
                  <button
                    className="btn-primary"
                    style={styles.cardBtn}
                    onClick={() => {
                      if (onAddToMixer) {
                        onAddToMixer(product);
                      } else {
                        alert(`¡"${product.name}" reservado conceptualmente!`);
                      }
                    }}
                  >
                    ✨ Estilizar / Probar
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div style={styles.emptyContainer}>
            <span style={styles.emptyIcon}>🔍</span>
            <h4 className="serif-title">No hay tesoros en esta categoría</h4>
            <p style={{ color: "var(--text-muted)" }}>
              Intenta restablecer tus filtros de era o prenda para explorar más prendas.
            </p>
          </div>
        )}
      </div>

      {/* Details Modal */}
      {activeModalProduct && (
        <div style={styles.modalOverlay} onClick={() => setActiveModalProduct(null)}>
          <div
            className="vintage-card"
            style={styles.modalContent}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div style={styles.modalHeader}>
              <h3 className="serif-title" style={styles.modalTitle}>
                {activeModalProduct.name}
              </h3>
              <button
                style={styles.closeBtn}
                onClick={() => setActiveModalProduct(null)}
              >
                ✕
              </button>
            </div>

            {/* Modal Body */}
            <div style={styles.modalBody}>
              {/* Product graphic large */}
              <div
                style={{
                  ...styles.modalGraphic,
                  background: `linear-gradient(135deg, ${activeModalProduct.colorHex}22 0%, ${activeModalProduct.colorHex}66 100%)`,
                }}
              >
                <span style={styles.largeIcon}>{activeModalProduct.imageIcon}</span>
                <span className="vintage-badge teal" style={styles.modalDecadeBadge}>
                  Original de los {activeModalProduct.decade}
                </span>
              </div>

              {/* Product description & story */}
              <div style={styles.modalInfo}>
                <div style={styles.badgeRow}>
                  <span className="vintage-badge peach">Condición: {activeModalProduct.condition}</span>
                  <span className="vintage-badge">Color: {activeModalProduct.colorName}</span>
                </div>

                <div style={styles.storySection}>
                  <h4 style={styles.storyHeader}>📜 Su Historia Vintage</h4>
                  <p style={styles.storyParagraph}>{activeModalProduct.history}</p>
                </div>

                <div style={styles.specSection}>
                  <div style={styles.specItem}>
                    <strong>Materiales:</strong> {activeModalProduct.material}
                  </div>
                  <div style={styles.specItem}>
                    <strong>Precio de Archivo:</strong> ${activeModalProduct.price} USD
                  </div>
                </div>

                <div style={styles.modalActions}>
                  <button
                    className="btn-primary"
                    style={{ width: "100%", justifyContent: "center" }}
                    onClick={() => {
                      if (onAddToMixer) {
                        onAddToMixer(activeModalProduct);
                      }
                      setActiveModalProduct(null);
                    }}
                  >
                    💃 Agregar a mi Probador Virtual
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: "2rem",
  },
  headerBlock: {
    textAlign: "center",
  },
  mainTitle: {
    fontSize: "2.4rem",
    color: "var(--bg-dark)",
  },
  subTitle: {
    fontSize: "1.1rem",
    marginTop: "0.2rem",
  },
  filtersCard: {
    padding: "1.5rem",
    display: "flex",
    flexDirection: "column",
    gap: "1.2rem",
    backgroundColor: "#ffffff",
  },
  filterSection: {
    display: "flex",
    alignItems: "center",
    gap: "1.5rem",
    flexWrap: "wrap",
  },
  filterLabel: {
    fontFamily: "var(--font-sans)",
    fontWeight: "700",
    fontSize: "0.9rem",
    color: "var(--bg-dark)",
    width: "110px",
  },
  filterButtonGroup: {
    display: "flex",
    gap: "0.6rem",
    flexWrap: "wrap",
  },
  filterBtn: {
    padding: "0.45rem 1rem",
    borderRadius: "30px",
    border: "1px solid",
    fontSize: "0.85rem",
    fontWeight: "600",
    cursor: "pointer",
    transition: "var(--transition-smooth)",
  },
  productGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: "2rem",
  },
  productCard: {
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    height: "100%",
  },
  imageContainer: {
    aspectRatio: "1/1",
    position: "relative",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  productIcon: {
    fontSize: "5.5rem",
    filter: "drop-shadow(0 4px 10px rgba(0,0,0,0.1))",
    transition: "transform 0.4s ease",
  },
  decadeTag: {
    position: "absolute",
    left: "1rem",
    top: "1rem",
  },
  conditionTag: {
    position: "absolute",
    right: "1rem",
    top: "1rem",
    backgroundColor: "#ffffff",
    color: "var(--text-dark)",
  },
  cardInfo: {
    padding: "1.5rem",
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
    flexGrow: 1,
  },
  productName: {
    fontSize: "1.3rem",
    color: "var(--bg-dark)",
  },
  materialText: {
    fontSize: "0.85rem",
    color: "var(--text-muted)",
  },
  priceRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    margin: "0.5rem 0",
  },
  priceVal: {
    fontSize: "1.1rem",
    fontWeight: "800",
    color: "var(--clay-brown)",
  },
  colorDotContainer: {
    display: "flex",
    alignItems: "center",
    gap: "0.4rem",
  },
  colorDot: {
    width: "12px",
    height: "12px",
    borderRadius: "50%",
    border: "1px solid rgba(0,0,0,0.1)",
  },
  colorLabel: {
    fontSize: "0.75rem",
    color: "var(--text-muted)",
    fontWeight: "600",
  },
  actionsRow: {
    marginTop: "auto",
    paddingTop: "0.8rem",
    display: "flex",
    gap: "0.5rem",
  },
  cardBtn: {
    width: "100%",
    justifyContent: "center",
    padding: "0.6rem 1.2rem",
    fontSize: "0.8rem",
  },
  emptyContainer: {
    gridColumn: "1 / -1",
    textAlign: "center",
    padding: "4rem 2rem",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "1rem",
    background: "#ffffff",
    border: "1px dashed var(--border-medium)",
    borderRadius: "16px",
  },
  emptyIcon: {
    fontSize: "3.5rem",
  },
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(56, 43, 38, 0.5)",
    backdropFilter: "blur(4px)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999,
    padding: "1rem",
  },
  modalContent: {
    backgroundColor: "#ffffff",
    width: "100%",
    maxWidth: "700px",
    animation: "float 0.3s ease-out",
    boxShadow: "0 20px 50px rgba(0,0,0,0.25)",
  },
  modalHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1.5rem",
    borderBottom: "1px solid var(--border-light)",
  },
  modalTitle: {
    fontSize: "1.6rem",
    color: "var(--bg-dark)",
  },
  closeBtn: {
    background: "transparent",
    border: "none",
    fontSize: "1.5rem",
    color: "var(--text-muted)",
    cursor: "pointer",
    transition: "var(--transition-smooth)",
    padding: "0.2rem",
  },
  modalBody: {
    display: "grid",
    gridTemplateColumns: "1.2fr 1.8fr",
    gap: "1.5rem",
    padding: "1.5rem",
  },
  modalGraphic: {
    aspectRatio: "1/1",
    borderRadius: "12px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    overflow: "hidden",
  },
  largeIcon: {
    fontSize: "6.5rem",
    filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.15))",
  },
  modalDecadeBadge: {
    position: "absolute",
    bottom: "1rem",
  },
  modalInfo: {
    display: "flex",
    flexDirection: "column",
    gap: "1.2rem",
  },
  badgeRow: {
    display: "flex",
    gap: "0.5rem",
    flexWrap: "wrap",
  },
  storySection: {
    backgroundColor: "var(--bg-secondary)",
    padding: "1rem",
    borderRadius: "8px",
    borderLeft: "4px solid var(--clay-brown)",
  },
  storyHeader: {
    fontSize: "0.95rem",
    fontWeight: "bold",
    marginBottom: "0.4rem",
    color: "var(--bg-dark)",
  },
  storyParagraph: {
    fontSize: "0.9rem",
    lineHeight: "1.5",
    color: "var(--text-dark)",
  },
  specSection: {
    display: "flex",
    flexDirection: "column",
    gap: "0.4rem",
    fontSize: "0.9rem",
  },
  specItem: {
    borderBottom: "1px solid var(--border-light)",
    paddingBottom: "0.3rem",
    color: "var(--text-muted)",
  },
  modalActions: {
    marginTop: "auto",
  },
};

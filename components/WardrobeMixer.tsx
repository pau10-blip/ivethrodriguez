import React, { useState, useEffect } from "react";
import { VintageProduct } from "./BoutiqueCatalog";

interface MixerItem {
  id: string;
  name: string;
  category: "tops" | "bottoms" | "jackets" | "accessories";
  imageIcon: string;
  colorHex: string;
  decade: string;
  price: number;
}

const STOCK_ITEMS: MixerItem[] = [
  // Tops
  { id: "m-top-1", name: "Top Corsé Durazno", category: "tops", imageIcon: "🌹", colorHex: "#E0A26E", decade: "Y2K", price: 55 },
  { id: "m-top-2", name: "Camisa Seda Crema", category: "tops", imageIcon: "👔", colorHex: "#E2D7A7", decade: "90s", price: 65 },
  { id: "m-top-3", name: "Cropped Blusa Encaje", category: "tops", imageIcon: "👚", colorHex: "#A36B57", decade: "70s", price: 48 },
  // Bottoms
  { id: "m-bot-1", name: "Falda Tartán Mostaza", category: "bottoms", imageIcon: "👗", colorHex: "#DEC582", decade: "80s", price: 72 },
  { id: "m-bot-2", name: "Jeans Rectos Tiro Alto", category: "bottoms", imageIcon: "👖", colorHex: "#597E8A", decade: "90s", price: 80 },
  { id: "m-bot-3", name: "Mini Falda Satén", category: "bottoms", imageIcon: "🛹", colorHex: "#E0A26E", decade: "Y2K", price: 50 },
  // Jackets
  { id: "m-jac-1", name: "Chaqueta Tweed Mostaza", category: "jackets", imageIcon: "🧥", colorHex: "#DEC582", decade: "80s", price: 120 },
  { id: "m-jac-2", name: "Trench Cuero Camel", category: "jackets", imageIcon: "🧥", colorHex: "#A36B57", decade: "90s", price: 145 },
  { id: "m-jac-3", name: "Chaqueta Denim Retro", category: "jackets", imageIcon: "🧥", colorHex: "#719F9D", decade: "80s", price: 95 },
  // Accessories
  { id: "m-acc-1", name: "Bolso Baguette Azul", category: "accessories", imageIcon: "👜", colorHex: "#597E8A", decade: "Y2K", price: 78 },
  { id: "m-acc-2", name: "Lentes Ámbar Ojo Gato", category: "accessories", imageIcon: "🕶️", colorHex: "#719F9D", decade: "70s", price: 35 },
  { id: "m-acc-3", name: "Pañuelo Seda Estampado", category: "accessories", imageIcon: "🧣", colorHex: "#A36B57", decade: "70s", price: 28 },
];

interface WardrobeMixerProps {
  incomingProduct: VintageProduct | null;
  onClearIncoming: () => void;
}

export default function WardrobeMixer({ incomingProduct, onClearIncoming }: WardrobeMixerProps) {
  // Slots states
  const [selectedTop, setSelectedTop] = useState<MixerItem>(STOCK_ITEMS[0]);
  const [selectedBottom, setSelectedBottom] = useState<MixerItem>(STOCK_ITEMS[3]);
  const [selectedJacket, setSelectedJacket] = useState<MixerItem>(STOCK_ITEMS[6]);
  const [selectedAccessory, setSelectedAccessory] = useState<MixerItem>(STOCK_ITEMS[9]);

  const [stylingTip, setStylingTip] = useState<string>("");

  // Process incoming items from catalog selection
  useEffect(() => {
    if (incomingProduct) {
      const mappedItem: MixerItem = {
        id: incomingProduct.id,
        name: incomingProduct.name,
        category: incomingProduct.category === "vestidos" ? "bottoms" : incomingProduct.category, // Map dress to bottom or top accordingly
        imageIcon: incomingProduct.imageIcon,
        colorHex: incomingProduct.colorHex,
        decade: incomingProduct.decade,
        price: incomingProduct.price,
      };

      if (mappedItem.category === "tops") {
        setSelectedTop(mappedItem);
      } else if (mappedItem.category === "bottoms") {
        setSelectedBottom(mappedItem);
      } else if (mappedItem.category === "jackets") {
        setSelectedJacket(mappedItem);
      } else if (mappedItem.category === "accessories") {
        setSelectedAccessory(mappedItem);
      }
      onClearIncoming();
    }
  }, [incomingProduct, onClearIncoming]);

  // Generate a dynamic fashion critique or styling tip based on combination
  useEffect(() => {
    const decades = [selectedTop.decade, selectedBottom.decade, selectedJacket.decade, selectedAccessory.decade];
    const uniqueDecades = Array.from(new Set(decades));
    
    if (uniqueDecades.length === 1) {
      setStylingTip(`¡Estilismo Perfecto! Has logrado un look monocronológico puro de los ${uniqueDecades[0]}. Es súper curado, nostálgico y con alta fidelidad histórica. ¡Un homenaje total al archivo!`);
    } else if (uniqueDecades.length >= 3) {
      setStylingTip(`¡Vibra Ecléctica Cool! Estás combinando prendas de los ${uniqueDecades.join(", ")}. Este choque de eras es una tendencia súper moderna de 'styling' urbano. El cuero y el satén balancean de maravilla el conjunto.`);
    } else {
      setStylingTip(`¡Clásico Urbano Feminino! La combinación entre los ${selectedTop.decade} y los ${selectedBottom.decade} crea un equilibrio ideal entre estructura retro y fluidez moderna. Agrega unos aros dorados para cerrar el look.`);
    }
  }, [selectedTop, selectedBottom, selectedJacket, selectedAccessory]);

  // Handle previous/next switching inside stock items
  const cycleItem = (category: "tops" | "bottoms" | "jackets" | "accessories", direction: number) => {
    const filtered = STOCK_ITEMS.filter((item) => item.category === category);
    const current = 
      category === "tops" ? selectedTop :
      category === "bottoms" ? selectedBottom :
      category === "jackets" ? selectedJacket : selectedAccessory;
    
    let index = filtered.findIndex((item) => item.id === current.id);
    if (index === -1) index = 0;

    let nextIndex = index + direction;
    if (nextIndex < 0) nextIndex = filtered.length - 1;
    if (nextIndex >= filtered.length) nextIndex = 0;

    const newItem = filtered[nextIndex];
    if (category === "tops") setSelectedTop(newItem);
    if (category === "bottoms") setSelectedBottom(newItem);
    if (category === "jackets") setSelectedJacket(newItem);
    if (category === "accessories") setSelectedAccessory(newItem);
  };

  const totalPrice = selectedTop.price + selectedBottom.price + selectedJacket.price + selectedAccessory.price;

  // Preset styles
  const applyPreset = (presetName: "boho" | "boss" | "y2k") => {
    if (presetName === "boho") {
      setSelectedTop(STOCK_ITEMS.find(i => i.id === "m-top-3") || STOCK_ITEMS[2]); // Blusa Encaje
      setSelectedBottom(STOCK_ITEMS.find(i => i.id === "m-bot-1") || STOCK_ITEMS[3]); // Falda Tartán
      setSelectedJacket(STOCK_ITEMS.find(i => i.id === "m-jac-3") || STOCK_ITEMS[8]); // Chaqueta Denim
      setSelectedAccessory(STOCK_ITEMS.find(i => i.id === "m-acc-2") || STOCK_ITEMS[10]); // Lentes Gato
    } else if (presetName === "boss") {
      setSelectedTop(STOCK_ITEMS.find(i => i.id === "m-top-2") || STOCK_ITEMS[1]); // Camisa Seda
      setSelectedBottom(STOCK_ITEMS.find(i => i.id === "m-bot-2") || STOCK_ITEMS[4]); // Jeans Rectos
      setSelectedJacket(STOCK_ITEMS.find(i => i.id === "m-jac-1") || STOCK_ITEMS[6]); // Chaqueta Tweed
      setSelectedAccessory(STOCK_ITEMS.find(i => i.id === "m-acc-3") || STOCK_ITEMS[11]); // Pañuelo Seda
    } else if (presetName === "y2k") {
      setSelectedTop(STOCK_ITEMS.find(i => i.id === "m-top-1") || STOCK_ITEMS[0]); // Corsé Durazno
      setSelectedBottom(STOCK_ITEMS.find(i => i.id === "m-bot-3") || STOCK_ITEMS[5]); // Mini Falda
      setSelectedJacket(STOCK_ITEMS.find(i => i.id === "m-jac-2") || STOCK_ITEMS[7]); // Trench Cuero
      setSelectedAccessory(STOCK_ITEMS.find(i => i.id === "m-acc-1") || STOCK_ITEMS[9]); // Bolso Baguette
    }
  };

  return (
    <div style={styles.container}>
      {/* Title */}
      <div style={styles.titleBlock}>
        <h2 className="serif-title" style={styles.mainTitle}>Probador Virtual "Mix & Match"</h2>
        <p className="italic-subtitle" style={styles.subTitle}>Experimenta combinando épocas, texturas y colores</p>
      </div>

      <div style={styles.contentGrid}>
        {/* Left column: Visual Outfit representation */}
        <div className="vintage-card" style={styles.previewCard}>
          <div style={styles.previewCanvas}>
            <span style={styles.canvasBackgroundDecoration}>PAU VINTAGE</span>

            {/* Jacket slot (Back layer / Overlay) */}
            <div style={styles.jacketOverlay}>
              <span style={styles.canvasIconLarge}>{selectedJacket.imageIcon}</span>
            </div>

            {/* Top & Bottom slots centered */}
            <div style={styles.canvasCoreOutfit}>
              <div style={styles.coreIcon}>{selectedTop.imageIcon}</div>
              <div style={styles.coreIcon}>{selectedBottom.imageIcon}</div>
            </div>

            {/* Accessory slot Floating */}
            <div style={styles.accessoryFloat} className="animate-float">
              <span style={styles.accessoryIcon}>{selectedAccessory.imageIcon}</span>
            </div>

            {/* Total pricing sticker */}
            <div style={styles.pricingSticker}>
              <div style={styles.pricingLabel}>LOOK COMPLETO</div>
              <div style={styles.pricingValue}>${totalPrice} USD</div>
            </div>
          </div>

          {/* Quick presets */}
          <div style={styles.presetsBar}>
            <span style={styles.presetsLabel}>Looks Pre-curados:</span>
            <button className="btn-secondary" style={styles.presetBtn} onClick={() => applyPreset("boho")}>🌿 Boho-Chic</button>
            <button className="btn-secondary" style={styles.presetBtn} onClick={() => applyPreset("boss")}>👔 Retro Boss</button>
            <button className="btn-secondary" style={styles.presetBtn} onClick={() => applyPreset("y2k")}>🍭 Y2K Pop</button>
          </div>
        </div>

        {/* Right column: Slots selectors */}
        <div style={styles.selectorsColumn}>
          {/* Top Slot selector */}
          <div className="vintage-card" style={styles.selectorRow}>
            <div style={styles.slotDetails}>
              <span className="vintage-badge" style={{ backgroundColor: "rgba(163,107,87,0.15)" }}>Prenda Superior</span>
              <h4 className="serif-title" style={styles.itemName}>{selectedTop.name}</h4>
              <div style={styles.itemMeta}>Era: {selectedTop.decade} // ${selectedTop.price} USD</div>
            </div>
            <div style={styles.controlsGroup}>
              <button style={styles.cycleBtn} onClick={() => cycleItem("tops", -1)}>◀</button>
              <div style={styles.controlIcon}>{selectedTop.imageIcon}</div>
              <button style={styles.cycleBtn} onClick={() => cycleItem("tops", 1)}>▶</button>
            </div>
          </div>

          {/* Bottom Slot selector */}
          <div className="vintage-card" style={styles.selectorRow}>
            <div style={styles.slotDetails}>
              <span className="vintage-badge" style={{ backgroundColor: "rgba(224,162,110,0.15)" }}>Prenda Inferior</span>
              <h4 className="serif-title" style={styles.itemName}>{selectedBottom.name}</h4>
              <div style={styles.itemMeta}>Era: {selectedBottom.decade} // ${selectedBottom.price} USD</div>
            </div>
            <div style={styles.controlsGroup}>
              <button style={styles.cycleBtn} onClick={() => cycleItem("bottoms", -1)}>◀</button>
              <div style={styles.controlIcon}>{selectedBottom.imageIcon}</div>
              <button style={styles.cycleBtn} onClick={() => cycleItem("bottoms", 1)}>▶</button>
            </div>
          </div>

          {/* Jacket Slot selector */}
          <div className="vintage-card" style={styles.selectorRow}>
            <div style={styles.slotDetails}>
              <span className="vintage-badge" style={{ backgroundColor: "rgba(222,197,130,0.15)" }}>Abrigos & Capas</span>
              <h4 className="serif-title" style={styles.itemName}>{selectedJacket.name}</h4>
              <div style={styles.itemMeta}>Era: {selectedJacket.decade} // ${selectedJacket.price} USD</div>
            </div>
            <div style={styles.controlsGroup}>
              <button style={styles.cycleBtn} onClick={() => cycleItem("jackets", -1)}>◀</button>
              <div style={styles.controlIcon}>{selectedJacket.imageIcon}</div>
              <button style={styles.cycleBtn} onClick={() => cycleItem("jackets", 1)}>▶</button>
            </div>
          </div>

          {/* Accessories Slot selector */}
          <div className="vintage-card" style={styles.selectorRow}>
            <div style={styles.slotDetails}>
              <span className="vintage-badge" style={{ backgroundColor: "rgba(113,159,157,0.15)" }}>Accesorios</span>
              <h4 className="serif-title" style={styles.itemName}>{selectedAccessory.name}</h4>
              <div style={styles.itemMeta}>Era: {selectedAccessory.decade} // ${selectedAccessory.price} USD</div>
            </div>
            <div style={styles.controlsGroup}>
              <button style={styles.cycleBtn} onClick={() => cycleItem("accessories", -1)}>◀</button>
              <div style={styles.controlIcon}>{selectedAccessory.imageIcon}</div>
              <button style={styles.cycleBtn} onClick={() => cycleItem("accessories", 1)}>▶</button>
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic Critique Banner */}
      <div className="vintage-card" style={styles.critiqueBanner}>
        <div style={styles.critiqueHeader}>
          <span style={{ fontSize: "1.4rem" }}>💡</span>
          <h4 className="serif-title" style={{ fontSize: "1.15rem", color: "var(--bg-dark)" }}>Nota del Estilista de Pau</h4>
        </div>
        <p style={styles.critiqueBody}>{stylingTip}</p>
      </div>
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
  titleBlock: {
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
  contentGrid: {
    display: "grid",
    gridTemplateColumns: "1.1fr 0.9fr",
    gap: "2.5rem",
    alignItems: "stretch",
  },
  previewCard: {
    backgroundColor: "var(--bg-secondary)",
    padding: "2rem",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "1.5rem",
  },
  previewCanvas: {
    width: "100%",
    maxWidth: "320px",
    aspectRatio: "3/4",
    backgroundColor: "#ffffff",
    borderRadius: "24px",
    border: "2px solid var(--border-medium)",
    boxShadow: "var(--shadow-medium)",
    position: "relative",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
    padding: "2rem",
  },
  canvasBackgroundDecoration: {
    position: "absolute",
    fontSize: "3.5rem",
    fontFamily: "var(--font-serif)",
    fontWeight: "900",
    color: "rgba(163,107,87,0.03)",
    top: "10%",
    userSelect: "none",
    pointerEvents: "none",
    transform: "rotate(-10deg)",
    whiteSpace: "nowrap",
  },
  jacketOverlay: {
    position: "absolute",
    width: "80%",
    height: "80%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    opacity: 0.15,
    zIndex: 1,
  },
  canvasIconLarge: {
    fontSize: "12rem",
  },
  canvasCoreOutfit: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "0.5rem",
    zIndex: 3,
  },
  coreIcon: {
    fontSize: "5.5rem",
    filter: "drop-shadow(0 4px 10px rgba(0,0,0,0.12))",
  },
  accessoryFloat: {
    position: "absolute",
    right: "12%",
    bottom: "20%",
    zIndex: 4,
  },
  accessoryIcon: {
    fontSize: "3.5rem",
    filter: "drop-shadow(0 5px 8px rgba(0,0,0,0.15))",
  },
  pricingSticker: {
    position: "absolute",
    left: "1.5rem",
    bottom: "1.5rem",
    backgroundColor: "var(--bg-dark)",
    color: "#ffffff",
    padding: "0.4rem 0.8rem",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
    zIndex: 5,
  },
  pricingLabel: {
    fontSize: "0.55rem",
    fontWeight: "bold",
    letterSpacing: "0.1em",
    opacity: 0.8,
  },
  pricingValue: {
    fontSize: "1rem",
    fontWeight: "800",
    color: "var(--soft-cream)",
  },
  presetsBar: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  presetsLabel: {
    fontFamily: "var(--font-sans)",
    fontSize: "0.85rem",
    fontWeight: "700",
    color: "var(--text-dark)",
    marginRight: "0.3rem",
  },
  presetBtn: {
    padding: "0.35rem 0.8rem",
    fontSize: "0.75rem",
  },
  selectorsColumn: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
    justifyContent: "center",
  },
  selectorRow: {
    backgroundColor: "#ffffff",
    padding: "1.2rem 1.5rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "1rem",
  },
  slotDetails: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "0.3rem",
    flexGrow: 1,
  },
  itemName: {
    fontSize: "1.1rem",
    color: "var(--bg-dark)",
  },
  itemMeta: {
    fontSize: "0.78rem",
    color: "var(--text-muted)",
    fontWeight: "600",
  },
  controlsGroup: {
    display: "flex",
    alignItems: "center",
    gap: "0.6rem",
  },
  cycleBtn: {
    backgroundColor: "var(--bg-secondary)",
    border: "none",
    borderRadius: "50%",
    width: "28px",
    height: "28px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "0.65rem",
    color: "var(--clay-brown)",
    cursor: "pointer",
    transition: "var(--transition-smooth)",
  },
  controlIcon: {
    fontSize: "2rem",
    width: "44px",
    textAlign: "center",
  },
  critiqueBanner: {
    backgroundColor: "rgba(226, 215, 167, 0.2)",
    borderLeft: "5px solid var(--warm-peach)",
    padding: "1.8rem",
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
  },
  critiqueHeader: {
    display: "flex",
    alignItems: "center",
    gap: "0.6rem",
  },
  critiqueBody: {
    fontSize: "0.95rem",
    lineHeight: "1.6",
    color: "var(--text-muted)",
  },
};

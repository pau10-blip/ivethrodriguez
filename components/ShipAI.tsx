"use client";

import React, { useState, useEffect, useRef } from "react";

interface Message {
  sender: "user" | "halo";
  text: string;
  time: string;
}

export default function ShipAI() {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "halo",
      text: "CONEXIÓN ESTABLECIDA // H.A.L.O. v9.4 (Heuristic Algorithmic Logic Operator) online. Esperando instrucciones de la tripulación...",
      time: "21:18:00",
    },
  ]);
  const [inputVal, setInputVal] = useState<string>("");
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scroll to bottom whenever messages list is updated
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const getTimeString = () => {
    return new Date().toLocaleTimeString("es-ES", { hour12: false });
  };

  const getAIResponse = (input: string): string => {
    const text = input.toLowerCase().trim();

    if (text.includes("estado") || text.includes("diagnostico") || text.includes("diagnóstico")) {
      return "DIAGNÓSTICO H.A.L.O: Núcleo de fusión estable al 98.4%. Escudos deflectores cargados al 92.4%. Velocidad de crucero estándar: 0.87 c. Personal en hipersueño estable. Soporte vital O2 al 98.2%. Todos los sistemas operativos.";
    }
    if (text.includes("warp") || text.includes("curvatura") || text.includes("motor")) {
      return "FÍSICA WARP: El motor warp genera una burbuja de distorsión cuántica alrededor de la nave, comprimiendo el espacio-tiempo al frente y expandiéndolo por detrás. Esto nos permite alcanzar velocidades superlumínicas relativas sin violar la relatividad local. Combustible de antimateria suficiente para 3 saltos hiperespaciales más.";
    }
    if (text.includes("destino") || text.includes("proxima") || text.includes("próxima")) {
      return "TRAYECTORIA: Nuestro destino es Próxima Centauri b, situada a 4.24 años luz. ETA (Tiempo de llegada estimado): 32 días terrestres. Las sondas atmosféricas indican presencia de atmósfera húmeda con nitrógeno y potencial de agua líquida continental.";
    }
    if (text.includes("agujero") || text.includes("sagitario") || text.includes("gravedad")) {
      return "ALERTA GRAVITACIONAL: Sagitario A* es el agujero negro supermasivo en el centro galáctico. Posee una masa de 4.1 millones de soles. No se recomienda trazar trayectorias de aproximación a menos de 0.5 años luz de su horizonte de sucesos debido a las fuerzas de marea destructivas.";
    }
    if (text.includes("autodestruccion") || text.includes("autodestrucción")) {
      return "⚠ CRÍTICO ⚠: Protocolo de autodestrucción simulado activado. Secuencia de seguridad iniciada... Esperando confirmación cuántica... [Broma del sistema]. H.A.L.O. no destruirá la nave hoy, Comandante.";
    }
    if (text.includes("hola") || text.includes("saludos") || text.includes("ayuda")) {
      return "Saludos, Comandante. Estoy lista para responder preguntas sobre la nave, telemetría ('estado'), física cuántica ('warp'), nuestro destino ('proxima') o exoplanetas locales ('sagitario'). O presione los botones de comandos rápidos.";
    }

    return "COMANDO NO RECONOCIDO. H.A.L.O. sugiere verificar la sintaxis de navegación o solicitar un autodiagnóstico general escribiendo 'estado'.";
  };

  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputVal.trim() || isTyping) return;

    const userMsg = inputVal;
    setInputVal("");

    const newMsgs: Message[] = [
      ...messages,
      {
        sender: "user",
        text: userMsg,
        time: getTimeString(),
      },
    ];

    setMessages(newMsgs);
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      setIsTyping(false);
      const aiReply = getAIResponse(userMsg);
      setMessages([
        ...newMsgs,
        {
          sender: "halo",
          text: aiReply,
          time: getTimeString(),
        },
      ]);
    }, 1200);
  };

  const triggerCommand = (command: string) => {
    setInputVal(command);
    // Submit slightly delayed to feel realistic
    setTimeout(() => {
      setInputVal(command);
      // Directly call handle message
      const newMsgs: Message[] = [
        ...messages,
        {
          sender: "user",
          text: command,
          time: getTimeString(),
        },
      ];
      setMessages(newMsgs);
      setIsTyping(true);

      setTimeout(() => {
        setIsTyping(false);
        const aiReply = getAIResponse(command);
        setMessages([
          ...newMsgs,
          {
            sender: "halo",
            text: aiReply,
            time: getTimeString(),
          },
        ]);
      }, 1000);
    }, 100);
  };

  return (
    <div style={styles.container}>
      {/* Terminal Display Panel */}
      <div className="glass-panel scanline-effect" style={styles.terminalCard}>
        <div style={styles.terminalHeader}>
          <div style={styles.avatar}>🟢</div>
          <div style={styles.terminalTitleGroup}>
            <span style={styles.terminalTitle}>COMPUTADOR CENTRAL // H.A.L.O. v9.4</span>
            <span style={styles.terminalSubtitle}>NÚCLEO MÁQUINA ACTIVO // ENLACE NEURAL</span>
          </div>
        </div>

        {/* Chat Feed */}
        <div style={styles.chatFeed} ref={scrollRef}>
          {messages.map((msg, index) => {
            const isHalo = msg.sender === "halo";
            return (
              <div
                key={index}
                style={{
                  ...styles.messageRow,
                  justifyContent: isHalo ? "flex-start" : "flex-end",
                }}
              >
                <div
                  style={{
                    ...styles.messageBubble,
                    background: isHalo ? "rgba(6, 182, 212, 0.06)" : "rgba(168, 85, 247, 0.08)",
                    borderColor: isHalo ? "rgba(6, 182, 212, 0.2)" : "rgba(168, 85, 247, 0.2)",
                  }}
                >
                  <div style={styles.messageHeader}>
                    <span className="telemetry-font" style={{ ...styles.senderName, color: isHalo ? "var(--accent-cyan)" : "var(--accent-nebula)" }}>
                      {isHalo ? "[H.A.L.O. COMPUTER]" : "[COMANDANTE]"}
                    </span>
                    <span className="telemetry-font" style={styles.messageTime}>
                      {msg.time}
                    </span>
                  </div>
                  <p className="telemetry-font" style={styles.messageText}>
                    {msg.text}
                  </p>
                </div>
              </div>
            );
          })}

          {/* Typing animation */}
          {isTyping && (
            <div style={styles.messageRow}>
              <div style={{ ...styles.messageBubble, background: "rgba(6, 182, 212, 0.03)", borderColor: "rgba(6, 182, 212, 0.08)" }}>
                <span className="telemetry-font" style={{ ...styles.senderName, color: "var(--accent-cyan)" }}>
                  H.A.L.O. ESTÁ PROCESSANDO CONSULTA CUÁNTICA...
                </span>
                <div style={styles.typingDots}>
                  <span style={styles.dot} />
                  <span style={styles.dot} />
                  <span style={styles.dot} />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input box */}
        <form style={styles.inputForm} onSubmit={handleSendMessage}>
          <input
            className="telemetry-font"
            type="text"
            placeholder="Ingrese consulta cuántica (ej. 'estado', 'warp', 'proxima')..."
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            style={styles.textInput}
            disabled={isTyping}
          />
          <button className="cyber-button" type="submit" style={styles.sendButton} disabled={isTyping}>
            ENVIAR
          </button>
        </form>
      </div>

      {/* Preset Action commands box */}
      <div className="glass-panel" style={styles.presetsCard}>
        <h3 style={styles.presetTitle}>MÓDULOS DE COMANDOS DIRECTOS</h3>
        <p style={styles.presetText}>
          Tome el control directo enviando macros pre-compilados al computador cuántico.
        </p>

        <div style={styles.presetsGrid}>
          <button className="cyber-button" onClick={() => triggerCommand("Hola")} style={styles.presetBtn} disabled={isTyping}>
            SALUDAR A LA IA
          </button>
          <button className="cyber-button" onClick={() => triggerCommand("Estado general")} style={styles.presetBtn} disabled={isTyping}>
            DIAGNÓSTICO SISTEMAS
          </button>
          <button className="cyber-button" onClick={() => triggerCommand("Física warp")} style={styles.presetBtn} disabled={isTyping}>
            TEORÍA MOTOR CURVATURA
          </button>
          <button className="cyber-button" onClick={() => triggerCommand("Destino Proxima")} style={styles.presetBtn} disabled={isTyping}>
            TRAYECTO PRÓXIMA b
          </button>
          <button className="cyber-button" onClick={() => triggerCommand("Agujero negro Sagitario")} style={styles.presetBtn} disabled={isTyping}>
            ANÁLISIS DE ANOMALÍA
          </button>
          <button
            className="cyber-button"
            onClick={() => triggerCommand("Autodestrucción")}
            style={{ ...styles.presetBtn, color: "var(--accent-red)", borderColor: "var(--accent-red)" }}
            disabled={isTyping}
          >
            AUTODESTRUCCIÓN
          </button>
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr",
    gap: "1.5rem",
    width: "100%",
  },
  terminalCard: {
    padding: "1.5rem",
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
    background: "rgba(3, 3, 10, 0.7)",
  },
  terminalHeader: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
    paddingBottom: "0.75rem",
  },
  avatar: {
    fontSize: "1.5rem",
    textShadow: "0 0 10px rgba(16, 185, 129, 0.6)",
  },
  terminalTitleGroup: {
    display: "flex",
    flexDirection: "column",
  },
  terminalTitle: {
    fontSize: "0.85rem",
    fontWeight: "bold",
    letterSpacing: "0.05em",
    color: "var(--text-primary)",
  },
  terminalSubtitle: {
    fontSize: "0.65rem",
    color: "var(--accent-cyan)",
    fontWeight: "600",
    letterSpacing: "0.08em",
  },
  chatFeed: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
    minHeight: "350px",
    maxHeight: "380px",
    overflowY: "auto",
    paddingRight: "0.5rem",
  },
  messageRow: {
    display: "flex",
    width: "100%",
  },
  messageBubble: {
    border: "1px solid",
    borderRadius: "12px",
    padding: "0.8rem 1rem",
    maxWidth: "85%",
    display: "flex",
    flexDirection: "column",
    gap: "0.4rem",
  },
  messageHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "1rem",
    borderBottom: "1px dashed rgba(255, 255, 255, 0.04)",
    paddingBottom: "0.2rem",
  },
  senderName: {
    fontSize: "0.65rem",
    fontWeight: "bold",
    letterSpacing: "0.05em",
  },
  messageTime: {
    fontSize: "0.6rem",
    color: "var(--text-muted)",
  },
  messageText: {
    fontSize: "0.85rem",
    lineHeight: "1.4",
    whiteSpace: "pre-line",
    color: "var(--text-primary)",
  },
  typingDots: {
    display: "flex",
    gap: "0.3rem",
    alignItems: "center",
    marginTop: "0.2rem",
  },
  dot: {
    width: "4px",
    height: "4px",
    borderRadius: "50%",
    background: "var(--accent-cyan)",
    display: "inline-block",
    animation: "pulse-slow 1s infinite alternate",
  },
  inputForm: {
    display: "flex",
    gap: "0.75rem",
    borderTop: "1px solid rgba(255, 255, 255, 0.05)",
    paddingTop: "1rem",
  },
  textInput: {
    flex: 1,
    background: "rgba(0, 0, 0, 0.3)",
    border: "1px solid rgba(255, 255, 255, 0.08)",
    borderRadius: "8px",
    padding: "0.75rem 1rem",
    color: "var(--text-primary)",
    outline: "none",
    fontSize: "0.85rem",
    transition: "var(--transition-smooth)",
  },
  sendButton: {
    padding: "0.75rem 1.5rem",
  },
  presetsCard: {
    padding: "1.5rem",
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
    background: "rgba(10, 10, 24, 0.4)",
  },
  presetTitle: {
    fontSize: "0.9rem",
    fontWeight: "bold",
    letterSpacing: "0.05em",
    color: "var(--text-secondary)",
  },
  presetText: {
    fontSize: "0.75rem",
    color: "var(--text-muted)",
    lineHeight: "1.4",
  },
  presetsGrid: {
    display: "flex",
    flexDirection: "column",
    gap: "0.75rem",
  },
  presetBtn: {
    width: "100%",
    justifyContent: "flex-start",
    padding: "0.7rem 1rem",
    fontSize: "0.75rem",
  },
};

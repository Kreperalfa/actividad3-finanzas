import "./ZPanel.css"; // Importa el CSS

export default function ZPanel({ Z, dictamen }) {
  // Determinar color según dictamen
  const dictamenClass =
    dictamen === "Crédito excelente"
      ? "z-good"
      : dictamen === "Crédito de riesgo normal"
      ? "z-warning"
      : "z-bad";

  return (
    <div className="z-card">
      <h2 className="z-title">🔮 Sistema Predictivo (Análisis Discriminante)</h2>
      <div className="z-content">
        <p>
          <span className="z-label">Valor Z:</span>{" "}
          <span className="z-value">{Z.toFixed(2)}</span>
        </p>
        <p>
          <span className="z-label">Dictamen:</span>{" "}
          <span className={`z-dictamen ${dictamenClass}`}>{dictamen}</span>
        </p>
      </div>
    </div>
  );
}

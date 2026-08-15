export default function ZPanel({ Z, dictamen }) {
  return (
    <div>
      <h2>Sistema Predictivo (Análisis Discriminante)</h2>
      <p>Valor Z: {Z.toFixed(2)}</p>
      <p>Dictamen: {dictamen}</p>
    </div>
  );
}

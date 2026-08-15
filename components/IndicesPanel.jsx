export default function IndicesPanel({ indices }) {
  return (
    <div>
      <h2>Índices Financieros</h2>
      <ul>
        <li>Razón Circulante: {indices.razonCirculante.toFixed(2)}</li>
        <li>Prueba Ácida: {indices.pruebaAcida.toFixed(2)}</li>
        <li>Razón de Endeudamiento: {indices.razonEndeudamiento.toFixed(2)}</li>
        <li>Rotación de Activos: {indices.rotacionActivos.toFixed(2)}</li>
        <li>Margen Neto: {indices.margenNeto.toFixed(2)}</li>
      </ul>
    </div>
  );
}

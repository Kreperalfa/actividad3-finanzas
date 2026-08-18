import "./IndicesPanel.css"; //  Importa el CSS

export default function IndicesPanel({ indices }) {
  return (
    <div className="indices-card">
      <h2 className="indices-title"> Índices Financieros</h2>
      <table className="indices-table">
        <thead>
          <tr>
            <th>Indicador</th>
            <th>Valor</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Razón Circulante</td>
            <td>{indices.razonCirculante.toFixed(2)}</td>
          </tr>
          <tr>
            <td>Prueba Ácida</td>
            <td>{indices.pruebaAcida.toFixed(2)}</td>
          </tr>
          <tr>
            <td>Razón de Endeudamiento</td>
            <td>{indices.razonEndeudamiento.toFixed(2)}</td>
          </tr>
          <tr>
            <td>Rotación de Activos</td>
            <td>{indices.rotacionActivos.toFixed(2)}</td>
          </tr>
          <tr>
            <td>Margen Neto</td>
            <td>{indices.margenNeto.toFixed(2)}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

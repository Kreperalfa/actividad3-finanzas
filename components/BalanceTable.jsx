import "./BalanceTable.css"; //  Importa el CSS

export default function BalanceTable({ balance }) {
  return (
    <div className="table-container">
      <table className="balance-table">
        <thead>
          <tr>
            <th>Cuenta</th>
            <th>Monto</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Activo Corriente</td><td>{balance.activoCorriente}</td></tr>
          <tr><td>Activo No Corriente</td><td>{balance.activoNoCorriente}</td></tr>
          <tr><td>Pasivo Corriente</td><td>{balance.pasivoCorriente}</td></tr>
          <tr><td>Pasivo No Corriente</td><td>{balance.pasivoNoCorriente}</td></tr>
          <tr><td>Patrimonio</td><td>{balance.patrimonio}</td></tr>
          <tr className={balance.descuadre !== 0 ? "descuadre-bad" : "descuadre-good"}>
            <td>Descuadre</td>
            <td>{balance.descuadre}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default function BalanceTable({ balance }) {
  return (
    <table border="1" cellPadding="5">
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
        <tr style={{ color: balance.descuadre !== 0 ? "red" : "green" }}>
          <td>Descuadre</td>
          <td>{balance.descuadre}</td>
        </tr>
      </tbody>
    </table>
  );
}

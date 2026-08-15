// lib/balance.js

export function clasificarCuentas(data) {
  const balance = {
    activoCorriente: 0,
    activoNoCorriente: 0,
    pasivoCorriente: 0,
    pasivoNoCorriente: 0,
    patrimonio: 0,
  };

  data.forEach((cuenta) => {
    const monto = parseFloat(cuenta.monto) || 0;

    switch (cuenta.tipo_saldo) {
      case "Liquidez":
      case "Derecho_Cobro":
      case "Almacen":
        balance.activoCorriente += monto;
        break;

      case "Inversion":
        if (cuenta.descripcion_cuenta.includes("Terreno")) {
          balance.activoNoCorriente += monto; // Terreno no se deprecia
        } else {
          const vidaUtil = parseInt(cuenta.vida_util_anios) || 0;
          const depreciacion = vidaUtil > 0 ? monto / vidaUtil : 0;
          balance.activoNoCorriente += monto - depreciacion;
        }
        break;

      case "Deuda_Corto":
        balance.pasivoCorriente += monto;
        break;

      case "Deuda_Largo":
        balance.pasivoNoCorriente += monto;
        break;

      case "Propietarios":
        balance.patrimonio += monto;
        break;

      default:
        break;
    }
  });

  return balance;
}

export function validarBalance(balance) {
  const activo = balance.activoCorriente + balance.activoNoCorriente;
  const pasivo = balance.pasivoCorriente + balance.pasivoNoCorriente;
  const patrimonio = balance.patrimonio;

  const descuadre = activo - (pasivo + patrimonio);

  return { activo, pasivo, patrimonio, descuadre };
}


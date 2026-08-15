// lib/predictivo.js

import { razonCirculante, apalancamientoInterno } from "./indices";

// Calcula Z usando el modelo discriminante
export function calcularZ(balance) {
  const X1 = razonCirculante(balance.activoCorriente, balance.pasivoCorriente);
  const X2 = apalancamientoInterno(
    balance.pasivoCorriente + balance.pasivoNoCorriente,
    balance.patrimonio
  );

  const Z = 0.4 * X1 + 0.6 * X2;
  return Z;
}

// Dictamen según el valor de Z
export function dictamenZ(Z) {
  if (Z > 1.4) return "Crédito excelente";
  if (Z >= 0.66 && Z <= 1.4) return "Crédito de riesgo normal";
  return "Crédito malo";
}

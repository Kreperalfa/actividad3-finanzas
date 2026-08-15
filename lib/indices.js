// lib/indices.js

// 📌 Liquidez
export function razonCirculante(activoCorriente, pasivoCorriente) {
  // Fórmula: Activo Corriente / Pasivo Corriente
  return pasivoCorriente > 0 ? activoCorriente / pasivoCorriente : 0;
}

export function pruebaAcida(activoCorriente, inventarios, pasivoCorriente) {
  // Fórmula: (Activo Corriente - Inventarios) / Pasivo Corriente
  return pasivoCorriente > 0
    ? (activoCorriente - inventarios) / pasivoCorriente
    : 0;
}

// 📌 Apalancamiento
export function razonEndeudamiento(totalPasivo, totalActivo) {
  // Fórmula correcta según PDF: Total Pasivo / Total Activo
  return totalActivo > 0 ? totalPasivo / totalActivo : 0;
}

// ✅ NUEVO: Apalancamiento Interno (Pasivo / Patrimonio)
export function apalancamientoInterno(totalPasivo, patrimonio) {
  // Fórmula: Total Pasivo / Patrimonio
  return patrimonio > 0 ? totalPasivo / patrimonio : 0;
}

// 📌 Actividad
export function rotacionActivos(ventas, totalActivos) {
  // Fórmula: Ventas / Activo Total
  return totalActivos > 0 ? ventas / totalActivos : 0;
}

// 📌 Rentabilidad
export function margenNeto(utilidadNeta, ventas) {
  // Fórmula: Utilidad Neta / Ventas
  return ventas > 0 ? utilidadNeta / ventas : 0;
}

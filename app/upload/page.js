"use client";
import { useState } from "react";
import FileUploader from "../../components/FileUploader";
import BalanceTable from "../../components/BalanceTable";
import IndicesPanel from "../../components/IndicesPanel";
import ZPanel from "../../components/ZPanel"; // ✅ nuevo panel para mostrar Z-score
import { clasificarCuentas, validarBalance } from "../../lib/balance";
import {
  razonCirculante,
  pruebaAcida,
  razonEndeudamiento,
  rotacionActivos,
  margenNeto,
  apalancamientoInterno, // ✅ añadimos apalancamiento interno
} from "../../lib/indices";
import { calcularZ, dictamenZ } from "../../lib/predictivo"; // ✅ funciones de Fase 3

export default function UploadPage() {
  const [balance, setBalance] = useState(null);
  const [indices, setIndices] = useState(null);
  const [zScore, setZScore] = useState(null); // ✅ nuevo estado para Z
  const [error, setError] = useState(null);

  const handleData = (data) => {
    try {
      const clasificado = clasificarCuentas(data);
      const resultado = validarBalance(clasificado);

      const activo = resultado.activo;
      const pasivo = resultado.pasivo;
      const patrimonio = resultado.patrimonio;

      // 🔎 Detectamos automáticamente según la descripción
      const ventas = parseFloat(data.find(c => c.descripcion_cuenta?.toLowerCase().includes("ventas"))?.monto) || 0;
      const costoVentas = parseFloat(data.find(c => c.descripcion_cuenta?.toLowerCase().includes("costo"))?.monto) || 0;
      const gastos = parseFloat(data.find(c => c.descripcion_cuenta?.toLowerCase().includes("gastos"))?.monto) || 0;
      const inventarios = parseFloat(data.find(c => c.descripcion_cuenta?.toLowerCase().includes("inventario"))?.monto) || 0;
      const depreciacion = parseFloat(data.find(c => c.descripcion_cuenta?.toLowerCase().includes("depreciacion"))?.monto) || 0;

      // ✅ Utilidad neta correcta: restando también la depreciación
      const utilidadNeta = ventas - costoVentas - gastos - depreciacion;

      const indicesCalculados = {
        razonCirculante: razonCirculante(clasificado.activoCorriente, clasificado.pasivoCorriente),
        pruebaAcida: pruebaAcida(clasificado.activoCorriente, inventarios, clasificado.pasivoCorriente),
        razonEndeudamiento: razonEndeudamiento(pasivo, activo), // ✅ Pasivo / Activo
        rotacionActivos: rotacionActivos(ventas, activo),
        margenNeto: margenNeto(utilidadNeta, ventas),
        apalancamientoInterno: apalancamientoInterno(pasivo, patrimonio), // ✅ añadido
      };

      // ✅ Fase 3: cálculo de Z-score con análisis discriminante
      const Z = calcularZ({ ...clasificado, ...resultado });
      const dictamen = dictamenZ(Z);

      setBalance({ ...clasificado, ...resultado });
      setIndices(indicesCalculados);
      setZScore({ Z, dictamen });
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h1>Subir archivo de datos</h1>
      <FileUploader onData={handleData} />

      {error && <p style={{ color: "red" }}>{error}</p>}
      {balance && <BalanceTable balance={balance} />}
      {indices && <IndicesPanel indices={indices} />}
      {zScore && <ZPanel Z={zScore.Z} dictamen={zScore.dictamen} />} {/* ✅ muestra Z */}
    </div>
  );
}

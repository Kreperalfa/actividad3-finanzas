"use client";
import { useState } from "react";
import FileUploader from "../components/FileUploader";
import BalanceTable from "../components/BalanceTable";
import IndicesPanel from "../components/IndicesPanel";
import ZPanel from "../components/ZPanel";
import { clasificarCuentas, validarBalance } from "../lib/balance";
import {
  razonCirculante,
  pruebaAcida,
  razonEndeudamiento,
  rotacionActivos,
  margenNeto,
  apalancamientoInterno,
} from "../lib/indices";
import { calcularZ, dictamenZ } from "../lib/predictivo";
import "./UploadPage.css"; // Importa el CSS

export default function UploadPage() {
  const [balance, setBalance] = useState(null);
  const [indices, setIndices] = useState(null);
  const [zScore, setZScore] = useState(null);
  const [error, setError] = useState(null);

  const handleData = (data) => {
    try {
      const clasificado = clasificarCuentas(data);
      const resultado = validarBalance(clasificado);

      const activo = resultado.activo;
      const pasivo = resultado.pasivo;
      const patrimonio = resultado.patrimonio;

      const ventas = parseFloat(data.find(c => c.descripcion_cuenta?.toLowerCase().includes("ventas"))?.monto) || 0;
      const costoVentas = parseFloat(data.find(c => c.descripcion_cuenta?.toLowerCase().includes("costo"))?.monto) || 0;
      const gastos = parseFloat(data.find(c => c.descripcion_cuenta?.toLowerCase().includes("gastos"))?.monto) || 0;
      const inventarios = parseFloat(data.find(c => c.descripcion_cuenta?.toLowerCase().includes("inventario"))?.monto) || 0;
      const depreciacion = parseFloat(data.find(c => c.descripcion_cuenta?.toLowerCase().includes("depreciacion"))?.monto) || 0;

      const utilidadNeta = ventas - costoVentas - gastos - depreciacion;

      const indicesCalculados = {
        razonCirculante: razonCirculante(clasificado.activoCorriente, clasificado.pasivoCorriente),
        pruebaAcida: pruebaAcida(clasificado.activoCorriente, inventarios, clasificado.pasivoCorriente),
        razonEndeudamiento: razonEndeudamiento(pasivo, activo),
        rotacionActivos: rotacionActivos(ventas, activo),
        margenNeto: margenNeto(utilidadNeta, ventas),
        apalancamientoInterno: apalancamientoInterno(pasivo, patrimonio),
      };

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
    <div className="container">
      <h1 className="title"> Análisis Financiero</h1>
      <p className="subtitle">Sube tu archivo CSV y obtén automáticamente el balance, indicadores y análisis predictivo.</p>

      <div className="card">
        <h2 className="card-title">Subir archivo de datos</h2>
        <FileUploader onData={handleData} />
        {error && <p className="error">{error}</p>}
      </div>

      <div className="grid">
        <div className="card">
          <h3 className="card-title">Balance</h3>
          {balance ? (
            <BalanceTable balance={balance} />
          ) : (
            <p className="empty">Aún no se ha procesado un balance.</p>
          )}
        </div>

        <div className="card">
          <h3 className="card-title">Indicadores</h3>
          {indices ? (
            <IndicesPanel indices={indices} />
          ) : (
            <p className="empty">Se mostrarán aquí los ratios calculados.</p>
          )}
        </div>
      </div>

      <div className="card">
        <h3 className="card-title">Z-score (Análisis predictivo)</h3>
        {zScore ? (
          <ZPanel Z={zScore.Z} dictamen={zScore.dictamen} />
        ) : (
          <p className="empty">El resultado del Z-score aparecerá aquí después del procesamiento.</p>
        )}
      </div>
    </div>
  );
}

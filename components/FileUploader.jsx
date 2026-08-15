"use client";
import Papa from "papaparse";

export default function FileUploader({ onData }) {
  const handleFile = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    Papa.parse(file, {
      header: true,          // Usa los encabezados del CSV
      skipEmptyLines: true,  // Ignora filas vacías
      complete: (results) => {
        onData(results.data); // Envía los datos al padre
      },
    });
  };

  return (
    <div>
      <label htmlFor="csvInput">Subir archivo CSV:</label>
      <input
        id="csvInput"
        type="file"
        accept=".csv"
        onChange={handleFile}
      />
    </div>
  );
}

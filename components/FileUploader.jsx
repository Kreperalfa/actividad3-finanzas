"use client";
import Papa from "papaparse";
import "./FileUploader.css"; //  Importa el CSS

export default function FileUploader({ onData }) {
  const handleFile = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        onData(results.data);
      },
    });
  };

  return (
    <div className="uploader">
      <label htmlFor="csvInput" className="uploader-label">
        Selecciona tu archivo CSV
      </label>
      <input
        id="csvInput"
        type="file"
        accept=".csv"
        onChange={handleFile}
        className="uploader-input"
      />
    </div>
  );
}

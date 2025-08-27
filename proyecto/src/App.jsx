import { useState } from "react";
import "./App.css";

function App() {
  const [cantidad, setCantidad] = useState("");
  const [moneda, setMoneda] = useState("usd-cop");
  const [resultado, setResultado] = useState(null);

  const tasas = {
    "usd-cop": 4100,   // 1 USD = 4100 COP (ejemplo fijo)
    "cop-usd": 1 / 4100,
    "eur-usd": 1.08,   // 1 EUR = 1.08 USD (ejemplo fijo)
    "usd-eur": 1 / 1.08,
  };

  const convertir = () => {
    if (!cantidad || isNaN(cantidad)) {
      setResultado("Ingrese un número válido");
      return;
    }
    const valor = parseFloat(cantidad) * tasas[moneda];
    setResultado(valor.toFixed(2));
  };

  return (
    <div className="app-container">
      <h1>🌍 Conversor de Monedas</h1>

      <input
        type="number"
        value={cantidad}
        onChange={(e) => setCantidad(e.target.value)}
        placeholder="Ingrese cantidad"
        className="input"
      />

      <select
        value={moneda}
        onChange={(e) => setMoneda(e.target.value)}
        className="select"
      >
        <option value="usd-cop">USD → COP</option>
        <option value="cop-usd">COP → USD</option>
        <option value="eur-usd">EUR → USD</option>
        <option value="usd-eur">USD → EUR</option>
      </select>

      <button onClick={convertir} className="btn">
        Convertir
      </button>

      {resultado !== null && (
        <h2 className="resultado">Resultado: {resultado}</h2>
      )}
    </div>
  );
}

export default App;


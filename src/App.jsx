import { useState } from "react";
import Encabezado from "./components/Encabezado";
import TarjetaPasaje from "./components/TarjetaPasaje.jsx";
import "./App.css";

function App() {
  const [pasajes, setPasajes] = useState(1);

  return (
    <div className="contenedor">
      <Encabezado />

      <div className="input-container">
        <label>N° de Pasajes:</label>

        <input
          type="number"
          min="1"
          value={pasajes}
          onChange={(e) => setPasajes(Number(e.target.value))}
        />
      </div>

      <TarjetaPasaje cantidad={pasajes} />
    </div>
  );
}

export default App;
import { useState } from "react";
import criaturasJSON from "./criaturas.json";

function App() {

  const [criaturaSeleccionada, setCriaturaSeleccionada] = useState(0);

  const criaturaActual = criaturasJSON[criaturaSeleccionada];

  return (
    <div className="bestiary">

      <header className="bestiary-header">
        <h1>Ivalice Bestiary</h1>
        <p>CLAN CENTURIO — ARCHIVOS DE IVALICE</p>
      </header>

      <main className="bestiary-interface">

        <section className="monster-panel">

          <h2>Bestiario</h2>

          <div className="monster-list">

            {criaturasJSON.map((creature, index) => (
              <div
                key={creature.name}
                className={
                  criaturaSeleccionada === index
                    ? "monster-item selected"
                    : "monster-item"
                }
                onClick={() => setCriaturaSeleccionada(index)}
              >
                <span className="monster-number">
                  {String(index + 1).padStart(3, "0")}
                </span>

                {creature.name}
              </div>
            ))}

          </div>

        </section>

        {criaturaActual && (
          <section className="detail-panel">

            <h2>{criaturaActual.name}</h2>

            <div className="monster-image">
              <img
                src={criaturaActual.imageUrl}
                alt={criaturaActual.name}
              />
            </div>

            <div className="monster-info">
              <p>Ubicación: {criaturaActual.location || "Desconocida"}</p>
              <p>Nivel: {criaturaActual.level || "Desconocido"}</p>
            </div>

          </section>
        )}

      </main>

      <footer className="bestiary-footer">
        REGISTROS: {criaturasJSON.length}
      </footer>

    </div>
  );
}

export default App;
import { useState, useEffect } from "react";

function CreatureCard(props) {
  return (
    <div className="creature-card">
      <img src={props.image} alt={props.name} />
      <h3>{props.name}</h3>
      <p>Ubicación: {props.location}</p>
      <p>Nivel: {props.level}</p>
    </div>
  )
}

const creatures = [
  {
    name: "Wild Saurian",
    location: "Dalmasca Estersand",
    image: "/images/wild-saurian.jpeg",
    level: 29
  },
  {
    name: "Cockatrice",
    location: "Giza Plains",
    image: "/images/cockatrice.png"
  },
  {
    name: "Wolf",
    location: "Giza Plains",
    image: "/images/wolf.png"
  }
];

function App() {

  const [criaturas, setCriaturas] = useState([]);

  useEffect(() => {
    fetch("/api/monsters?gameId=12&pageSize=446")
      .then((response) => response.json())
      .then((data) => {
        setCriaturas(data.items)
        console.log(data.items.length)
      })
  }, []);

  return (
    <div>
      <h1>Ivalice Bestiary</h1>
      <p>La enciclopedia de criaturas de Ivalice</p>

      <h2>Bestiario</h2>

      <div className="creature-list">

        {criaturas.map((creature) => (
          <CreatureCard
            key={creature.name}
            name={creature.name}
            location={creature.location}
            image={creature.imageUrl}
            level={creature.level}
          />
        ))}

      </div>

    </div>
  )
}

export default App
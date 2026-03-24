import React, { useState } from "react";
import "../styles/ClimateGases.css";

const elements = [
  { name: "Compost bins", emoji: "🌾", type: "good" },
  { name: "Solar panels", emoji: "🌞", type: "good" },
  { name: "Medicinal plants", emoji: "🌿", type: "good" },
  { name: "Chemical factories", emoji: "⚗️", type: "bad" },
  { name: "Power plants", emoji: "🔋", type: "bad" },
  { name: "Plastic waste", emoji: "🛍️", type: "bad" },
  { name: "Rainwater harvesting", emoji: "💧", type: "good" },
  { name: "Recycling bins", emoji: "♻️", type: "good" },
  { name: "Burning garbage", emoji: "🔥", type: "bad" },
  { name: "Factories", emoji: "🏭", type: "bad" },
  { name: "Trees", emoji: "🌳", type: "good" },
  { name: "Native flowers", emoji: "🌻", type: "good" },
  { name: "Bird feeders", emoji: "🐦", type: "good" },
  { name: "Vehicles", emoji: "🚗", type: "bad" },
  { name: "Airplanes", emoji: "✈️", type: "bad" },
  { name: "Household appliances", emoji: "🧯", type: "bad" },
  { name: "Bicycles", emoji: "🚲", type: "good" },
  { name: "Bee hotels", emoji: "🐝", type: "good" },
  { name: "Farming tools", emoji: "🚜", type: "bad" },
  { name: "Food waste", emoji: "🥫", type: "bad" }
];


function ClimateGases() {
  const [clickedItems, setClickedItems] = useState({});

  const handleClick = (index) => {
    setClickedItems((prev) => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  return (
    <div className="city-container">
      {elements.map((item, index) => (
        <div
          key={index}
          className={`element ${item.type}`}
          onClick={() => handleClick(index)}
        >
          <div className="emoji">{item.emoji}</div>
          <div className="name">{item.name}</div>
          {clickedItems[index] && (
            <div className={`overlay ${item.type}`}></div>
          )}
        </div>
      ))}
      <img src="images/hero.png" alt="HERO" className="hero-image"/>
      <img src="images/gemin_dog.png" alt="GEMIN_DOG" className="gemin-dog" />

      <div className="talk-hero">
Hey! my upcoming SUPER HEROS select the elements that are GOOD for our planet 🌍
 and the ones that are BAD for it!
      </div>
        <div className="talk-dog">
Hello juniors if your click is red its means BAD for the planet and if its green its GOOD for it! 🐾</div>
    </div>
  );
}

export default ClimateGases;

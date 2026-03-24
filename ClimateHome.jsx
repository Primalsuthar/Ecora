import React, { useState } from "react";
import { redirect, useNavigate } from "react-router-dom"; // for navigation
import "../styles/ClimateHome.css";

const ClimateHome = () => {
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);
  const [isHo, setIsHo] = useState(false);
  const [isHoa, setIsHoa] = useState(false);
  const [isHob, setIsHob] = useState(false);
  const goToAnotherPage = () => {
    navigate("/ClimateRoom"); // Change this to your desired route
  };

  return (
    <div className="climate-home-container">
      <img src="/images/Home.png" alt="Home" className="home" />
      <img src="/images/hero.png" alt="Hero" className="hero" />

      {/* Clickable area on the home image */}
      <div
        className="clickable-area-home"
        onClick={goToAnotherPage}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      />

      {/* RoomText only appears on hover */}
      {isHovered && (
        <div className="RoomText">
          An empty room's AC, fan, and TV waste energy. <br />
          An open fridge leaks HFCs,
          a potent greenhouse gas. Rotting garbage emits METHANE, <br />
          further fueling climate change. These habits harm our planet.
        </div>
      )}
      <div className="clickable-area-home1"
        onMouseEnter={() => setIsHo(true)}
        onMouseLeave={() => setIsHo(false)}
      />

      {isHo && (
        <div className="RoomText1" >
          Old items inside rooms like paint, glue, plastics,
          carpets, stored fuel, and mold release CO₂,
          volatile organic compounds (VOCs), and other toxic gases.
          These harm indoor air quality and the environment.

        </div>
      )}

      <div className="clickable-area-home2" 
        onMouseEnter={() => setIsHoa(true)}
        onMouseLeave={() => setIsHoa(false)}
      />
      {isHoa && (
        <div className="RoomText2" >
       A woman sorts newspapers, plastic, and glass, 
       preparing them for recycling. Behind her, a cycle leans,
        reminding that using it instead of a vehicle saves nature,
         reduces pollution, and protects Earth.
        </div>
      )}  

      <div className="clickable-area-home3" 
        onMouseEnter={() => setIsHob(true)}
        onMouseLeave={() => setIsHob(false)}
      />
      {isHob && (
        <div className="RoomText3" >
        Here a person collect and sell old plastic and rags for recycling, 
        it stops them from going to landfills or rivers. 
        This helps keep the Earth clean and fight pollution and climate change.
         Everyone benefits!

        </div>
      )}  
    </div>
  );
};

export default ClimateHome;

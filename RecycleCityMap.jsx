import React from "react";
import { useNavigate } from "react-router-dom";  // Import navigation hook
import "./styles/RecycleCityMap.css"; // move styles here for cleaner code

function RecycleCityMap() {
  const navigate = useNavigate(); // Initialize navigate function
    const goToClimateChange = () => {
    navigate("/ClimateChange"); // ✅ Navigate to ClimateChange route
  };
  const goToClimateHome = () => {
    navigate("/ClimateHome"); // New route for ClimateHome
  };
 
const goToClimateChangeMap = () => {
    navigate("/ClimateChangeMap"); 
}
  return (
    <div className="map-container">
      {/* Main Map */}
      <img
        src="/images/main_img.png"
        alt="Recycle City"
        className="main-map"
      />

      {/* Clickable Area on specific polygonal spot */}
      <div
        className="clickable-area"
        onClick={goToClimateHome}
        
      />

      <div className="clickable-map"
      onClick={goToClimateChangeMap} />

      {/* Pollution Cloud (overlay) */}
      <div className="pollution-cloud-wrapper">
        <img
          src="/images/pollution_cloud.png"
          alt="Pollution Cloud"
          className="pollution-cloud"
        />
        <div className="pollution-text">
          Air pollution from vehicles, industries, and burning fuels harms health, causing respiratory diseases. 
          It damages ecosystems, reduces visibility, worsens climate change,
          and threatens overall environmental balance.
        </div>
      </div>
      {/* Additional pollution clouds */}
      <img src="/images/pollution_cloud.png" alt="Pollution Cloud" className="pollution-cloud1" />
      <img src="/images/pollution_cloud.png" alt="Pollution Cloud" className="pollution-cloud2" />
      <img src="/images/pollution_cloud.png" alt="Pollution Cloud" className="pollution-cloud3" />
      <img src="/images/pollution_cloud.png" alt="Pollution Cloud" className="pollution-cloud4" />
      <img src="/images/pollution_cloud.png" alt="Pollution Cloud" className="pollution-cloud5" />

      {/* Windmill Section */}
      <div className="image-container">
        <img src="/images/windmill_3522702.png" alt="Wind Power" className="wind-power" />
        <img src="/images/windmill_3522702.png" alt="Wind Power" className="wind-power1" />
        <div className="text-overlay">
          🌱 Wind power is a renewable energy source. One turbine can prevent
          more than 1,500 tons of carbon dioxide emissions each year.
        </div>
      </div>

      {/* Deforestation Section */}
      <div className="image-container1">
        <img src="/images/jcb.png" alt="jcb" className="jcb1"/>
        <img src="/images/deforestation.png" alt="Deforestation" className="deforestation" />
        <div className="text-overlay1">
          Deforestation destroys forests, harming wildlife and reducing biodiversity.
          It increases greenhouse gases, disrupts water cycles, causes soil erosion, 
          and accelerates climate change, leading to floods, droughts, and environmental imbalance.
        </div>
      </div>

      {/* Solar Panel Section */}
      <div className="image-container2">
        <img src="/images/sun.png" alt="Sun" className="sun" />
        <img src="/images/solar-panel.png" alt="solar-panel" className="solar-panel"/>
        <div className="text-overlay2">
          Solar energy is a clean, renewable resource. It reduces reliance on fossil fuels,
          lowers electricity bills, and decreases greenhouse gas emissions.
        </div>
      </div>

      {/* Cloud Section */}
      <div className="cloud-container">
        <img src="/images/cloud.png" alt="Cloud" className="cloud1" />
        <img src="/images/cloud.png" alt="Cloud" className="cloud2" />
        <div className="cloud-text">
          Rainwater harvesting collects and stores rain for later use, reducing water scarcity. 
          It conserves groundwater, lowers bills, prevents flooding, and provides a sustainable,
          eco-friendly water supply for homes and communities.
        </div>
      </div>

      {/* Herb Section with clickable image */}
      <div className="herb-container">
        <img
          src="/images/hero.png"
          alt="Herb"
          className="herb"
          style={{ cursor: "pointer" }}
          onClick={goToClimateChange} // Navigation on click
        />
        <div className="herb-text">
          Hey friends! Do you want to become a superhero like me and turn your
          city into a pollution-free and green place? Come join me!
        </div>
      </div>
    </div>
  );
}

export default RecycleCityMap;

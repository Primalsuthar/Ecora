import React, { useState } from "react";
import "../styles/cyclone.css";

const Cyclone = () => {
  const totalScenes = 25;
  const scenes = Array.from({ length: totalScenes }, (_, i) => `/images/cyclone/Scene${i + 1}.png`);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [showCongrats, setShowCongrats] = useState(false);

  const handleNext = () => {
    if (currentIndex < scenes.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setShowCongrats(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setShowCongrats(false);
  };

  return (
    <div className="cyclone-page">
      {!showCongrats ? (
        <div className="scene-container">
          <div className="image-box fade-in">
            <img src={scenes[currentIndex]} alt={`Scene ${currentIndex + 1}`} />
          </div>
          <div className="next_botton" onClick={handleNext}>
            NEXT
          </div>
          <div className="progress-container">
            <div
              className="progress-bar"
              style={{ width: `${((currentIndex + 1) / totalScenes) * 100}%` }}
            ></div>
          </div>
        </div>
      ) : (
        <div className="congrats-box bounce">
          <h2>🎉 Congratulations! You completed the Cyclone Journey! 🌪</h2>
          <div className="restart_botton" onClick={handleRestart}>
             Restart
          </div>
        </div>
      )}
        {currentIndex === 0 && (
    <div className="Ans_1"> click on NEXT <br />
    for full story </div>
  )}

      {currentIndex === 4 && (
        <div className="Ans_1"> A TORNADO </div>
      )}

      {currentIndex === 6 && (
        <div className="Ans_1"> A LOUD ROAR, LIKE A FREIGHT TRAIN </div>
      )}
      {currentIndex === 9 && (
        <div className="Ans_1"> TO THE BASEMENT LEVEL </div>
      )}
      {currentIndex === 12 && (
        <div className="Ans_1"> STAY IN THE HALLWAY </div>
      )}
      {currentIndex === 16 && (
        <div className="Ans_1"> NO </div>
      )}
      {currentIndex === 23 && (
        <div className="Ans_1"> SEND A TEXT </div>
      )}
      <img src="/images/hero.png" alt="hero" className="hero" />
        <div className="how_cyclone"> 🌪️ HOW A CYCLONE BUILD ?</div>
    </div>
  );
};

export default Cyclone;

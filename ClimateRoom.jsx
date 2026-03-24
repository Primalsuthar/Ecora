import React, { useState, useEffect } from "react";
import "../styles/ClimateRoom.css";
<link
  rel="stylesheet"
  href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
/>

const ClimateRoom = () => {
  const [isGarbageVisible, setIsGarbageVisible] = useState(true);
  const [isOnTVVisible, setIsOnTVVisible] = useState(true);
  const [isOpenFreezeVisible, setIsOpenFreezeVisible] = useState(true);
  const [isOnACVisible, setIsOnACVisible] = useState(true);
  const [isAllGone, setIsAllGone] = useState(false);

  // Use useEffect to update isAllGone only when states change
  useEffect(() => {
    if (
      !isGarbageVisible &&
      !isOnTVVisible &&
      !isOpenFreezeVisible &&
      !isOnACVisible &&
      !isAllGone
    ) {
      setIsAllGone(true);
    }
  }, [isGarbageVisible, isOnTVVisible, isOpenFreezeVisible, isOnACVisible, isAllGone]);

  return (
    <div className="climate-room-container">
      <img src="./images/GoodRoom.png" alt="Good Room" className="GoodRoom" />

      {isGarbageVisible && (
        <img
          src="./images/Garbage.png"
          alt="Garbage"
          className="Garbage"
          onClick={(e) => {
            e.stopPropagation();
            setIsGarbageVisible(false);
          }}
        />
      )}

      {isOnTVVisible && (
        <img
          src="./images/OnTV.png"
          alt="On TV"
          className="OnTV"
          onClick={(e) => {
            e.stopPropagation();
            setIsOnTVVisible(false);
          }}
        />
      )}

      {isOpenFreezeVisible && (
        <img
          src="./images/OpenFreeze.png"
          alt="Open Freeze"
          className="OpenFreeze"
          onClick={(e) => {
            e.stopPropagation();
            setIsOpenFreezeVisible(false);
          }}
        />
      )}

      {isOnACVisible && (
        <img
          src="./images/OnAC.png"
          alt="On AC"
          className="OnAC"
          onClick={(e) => {
            e.stopPropagation();
            setIsOnACVisible(false);
          }}
        />
      )}

      {isAllGone && (
        <div className="all-message">
           <span className="icon"><i className="fas fa-star"></i></span>
        {/* 🎉Congratulations🎉 you resolved! Great job helping the environment! <br /> */}
          Now you should do the same with your room.
        </div>
      )}

      <img src="./images/hero.gif" alt="Hero" className="Hero" />

      <div className="text">
        An empty room's on AC, fan, and TV waste energy. An open fridge leaks HFCs, a potent greenhouse gas.
        Rotting garbage emits methane, further fueling climate change. These habits harm our planet.
      </div>
    </div>
  );
};

export default ClimateRoom;

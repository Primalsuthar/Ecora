// src/Components/ClimateTalks.jsx

import React, { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";  
import "../styles/ClimateTalks.css";

const videos = [
  "/images/con1.mp4",
  "/images/con2.mp4",
  "/images/con3.mp4",
];

const ClimateTalks = () => {
  const videoRef = useRef(null);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    const handleEnded = () => {
      setCurrentVideoIndex((prevIndex) =>
        prevIndex < videos.length - 1 ? prevIndex + 1 : 0
      );
    };

    videoElement.addEventListener("ended", handleEnded);

    return () => {
      videoElement.removeEventListener("ended", handleEnded);
    };
  }, []);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (videoElement) {
      videoElement.load();
      videoElement.play().catch((error) => {
        console.log("Autoplay failed:", error);
      });
    }
  }, [currentVideoIndex]);

  const handleStatementClick = () => {
    navigate("/ClimateGases");
  };

  return (
    <div className="climate-talks-container">
      <video
        ref={videoRef}
        width="640"
        height="360"
        autoPlay
         
      >
        <source src={videos[currentVideoIndex]} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className="statement" onClick={handleStatementClick}>
        Let's go to identify the elements that are GOOD and BAD for our planet! 🌍
      </div>
    </div>
  );
};

export default ClimateTalks;

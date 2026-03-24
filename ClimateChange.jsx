import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/ClimateChange.css"; // Import CSS for styling

function ClimateChange() {
  const navigate = useNavigate();

  // ✅ Define state at the top level
  const [videoEnded, setVideoEnded] = useState(false);

  // ✅ Function to handle video end
  const handleVideoEnd = () => {
    setVideoEnded(true);
  };

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      console.log("Speech Recognition not supported");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.lang = "en-US";

    recognition.start();

    recognition.onresult = (event) => {
      const transcript = event.results[event.results.length - 1][0].transcript.trim().toLowerCase();
      console.log("Heard:", transcript);

      if (transcript.includes("yes")) {
        console.log("Navigating to ClimateChangeStudy...");
        recognition.stop();
        navigate("/ClimateChangeStudy"); // Redirect to next page
      }
    };

    recognition.onerror = (event) => {
      console.error("Error in speech recognition:", event.error);
    };

    return () => {
      recognition.stop();
    };
  }, [navigate]);

  return (
    <div className="climate-change-container">
      <video src="/images/SuperHero.mp4" autoPlay playsInline onEnded={handleVideoEnd}>
        Your browser does not support the video tag.
      </video>

      {/* ✅ Show sayYes div only after video ends */}
      {videoEnded && (
        <div className="sayYes">
          say YES to come with me on a journey to learn more about climate change!
        </div>
      )}
    </div>
  );
}

export default ClimateChange;

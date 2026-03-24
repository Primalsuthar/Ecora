import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
  Title,
} from "chart.js";
import "../styles/ClimateChangeStudy.css";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
  Title
);

const temperatureData = [
  { year: 1880, anomaly: -0.12 },
  { year: 1890, anomaly: -0.08 },
  { year: 1900, anomaly: -0.05 },
  { year: 1910, anomaly: -0.03 },
  { year: 1920, anomaly: 0.01 },
  { year: 1930, anomaly: 0.05 },
  { year: 1940, anomaly: 0.08 },
  { year: 1950, anomaly: 0.02 },
  { year: 1960, anomaly: -0.04 },
  { year: 1970, anomaly: 0.03 },
  { year: 1980, anomaly: 0.12 },
  { year: 1990, anomaly: 0.28 },
  { year: 2000, anomaly: 0.45 },
  { year: 2010, anomaly: 0.65 },
  { year: 2020, anomaly: 0.95 },
  { year: 2023, anomaly: 1.02 },
];

function ClimateChangeStudy() {
  const navigate = useNavigate(); // ✅ React Router navigation
  const [selectedYear, setSelectedYear] = useState(2023);
  const [step, setStep] = useState(0); // controls dialogues

  const years = temperatureData.map((item) => item.year);
  const anomalies = temperatureData.map((item) => item.anomaly);

  const chartData = {
    labels: years,
    datasets: [
      {
        label: "🌡 Temperature Anomaly (°C)",
        data: anomalies,
        borderColor: "rgba(255, 99, 132, 1)",
        backgroundColor: "rgba(255, 99, 132, 0.3)",
        fill: true,
        tension: 0.4,
        pointRadius: 6,
        pointHoverRadius: 10,
        pointBackgroundColor: "rgba(255, 206, 86, 0.8)",
        pointHoverBackgroundColor: "rgba(255, 159, 64, 1)",
      },
    ],
  };

  const options = {
    responsive: true,
    animation: { duration: 1500, easing: "easeOutBounce" },
    plugins: {
      title: {
        display: true,
        text: "🌍 Global Temperature Trends 🔥",
        font: { size: 24, weight: "bold" },
      },
      tooltip: {
        enabled: true,
        callbacks: {
          label: (context) => {
            const value = context.raw;
            return `Anomaly: ${value}°C ${value > 0 ? "🔥" : "❄️"}`;
          },
        },
      },
    },
    scales: {
      y: { title: { display: true, text: "Temperature Anomaly (°C)" } },
      x: { title: { display: true, text: "Year" } },
    },
  };

  const handleSliderChange = (e) => {
    setSelectedYear(parseInt(e.target.value));
  };

  useEffect(() => {
    if (step < 7) {
      const timer = setTimeout(() => setStep((prev) => prev + 1), 7000);
      return () => clearTimeout(timer);
    }
  }, [step]);

  return (
    <div className="climate-container p-6 bg-gray-50 min-h-screen font-sans">
      {/* Clickable header */}
      <h3 style={{ color: "#5877bbff" , border: "2px solid #5877bbff", cursor: "pointer", padding: "8px",
       borderRadius: "8px",marginLeft: "550px",textAlign: "center",width: "420px",marginTop: "10px",
      background: "linear-gradient(135deg, #a8edea, #fed6e3)"}}
        className="text-3xl font-bold text-blue-600 cursor-pointer hover:underline mb-4"
        onClick={() => navigate("/ClimateTalks")}
      >
        Climate Change Class
      </h3>

      {/* Main title */}
      <h1 className="animated-title text-2xl md:text-3xl font-bold mb-6">
        🌱 Climate Change Study 📊
      </h1>

      {/* Chart */}
      <div className="chart-area mb-6">
        <Line data={chartData} options={options} />
      </div>

      {/* Year slider */}
      <div className="slider-area mb-6">
        <input
          type="range"
          min={years[0]}
          max={years[years.length - 1]}
          value={selectedYear}
          onChange={handleSliderChange}
          className="w-full"
        />
        <div className="year-display-container mt-1 text-center">
          Year: <span className="year-display font-semibold">{selectedYear}</span>
        </div>
      </div>

      {/* Fun fact */}
      <div className="fun-fact text-center text-green-700 mb-6">
        🌎 Learn how temperature changes impact animals, plants, and people!
      </div>

      {/* Images */}
      <div className="flex justify-center gap-4 mb-6">
        <img src="/images/hero.png" alt="hero" className="hero-image w-40 md:w-48" />
        <img src="/images/gemin_dog.png" alt="gemin_dog" className="gemin-dog w-32 md:w-40" />
      </div>

      {/* Dialogues */}
      {step === 0 && <div className="hero_talk1 mb-4">Hey! My super partner you know? <br />The TEMPERATURE of EARTH is rising day by day</div>}
      {step === 1 && <div className="dog_talk1 mb-4">Wooh! Why this happening? 🌍 🐾</div>}
      {step === 2 && <div className="hero_talk2 mb-4">Earth’s 🌍 temperature rises due to greenhouse gases ♨️ from burning fossil fuels ⛽, deforestation 🌳, pollution 🏭, and human activities 🚗. Teach everyone about it! 💪🏼</div>}
      {step === 3 && <div className="dog_talk2 mb-4"> I don’t know about greenhouse gases ♨️ and burning fossil fuels ⛽ 🐶🌟</div>}
      {step === 4 && <div className="hero_talk3 mb-4">🔥⛽ Burn fossil fuels → CO₂ & CH₄ rise ♨️ → trap heat 🌡️ → Earth warms 🌍 → ice melts 🧊, storms 🌪️, oceans 🌊 change!</div>}
      {step === 5 && <div className="dog_talk3 mb-4">And this creates climate change? Are we losing our natural home? 🌍💚</div>}
      {step === 6 && <div className="hero_talk4 mb-4">Yes! But we can help by using clean energy 🌞, saving trees 🌳, recycling ♻️, and spreading the word 📢!</div>}
      {step === 7 && <div className="dog_talk4 mb-4">Let’s do it together! Yeeeeeee! 🌍💪🏼</div>}
    </div>
  );
}

export default ClimateChangeStudy;

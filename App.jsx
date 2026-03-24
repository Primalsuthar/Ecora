import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import RecycleCityMap from "./RecycleCityMap";
import Scoreboard from "./Score";
import Profile from "./Profile";
import ClimateChange from "./Components/ClimateChange";
import ClimateChangeStudy from "./Components/ClimateChangeStudy";
import ClimateGases from "./Components/ClimateGases";
import ClimateTalks from "./Components/ClimateTalks";
import ClimateHome from "./Components/ClimateHome";
import ClimateRoom from "./Components/ClimateRoom";
import ClimateChangeMap from "./Components/ClimateChangeMap";
import Flood from "./Components/Flood";
import Drought from "./Components/Drought";
import Cyclone from "./Components/Cyclone";
import Meltingice from "./Components/meltingice";
import Sealevel from "./Components/sealevel";
import Wildlife from "./Components/wildlife";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<RecycleCityMap />} />
        <Route path="/Score" element={<Scoreboard />} />
        <Route path="/Profile" element={<Profile />} />
        <Route path="/ClimateChange" element={<ClimateChange />} />
        <Route path="/ClimateChangeStudy" element={<ClimateChangeStudy />} />
        <Route path="/ClimateGases" element={<ClimateGases />} />
        <Route path="/ClimateTalks" element={<ClimateTalks />} />
        <Route path="/ClimateHome" element={<ClimateHome />} />
        <Route path="/ClimateRoom" element={<ClimateRoom />} />
        <Route path="/ClimateChangeMap" element={<ClimateChangeMap />} />
        <Route path="/Flood" element={<Flood />} />
        <Route path="/Drought" element={<Drought />} />
        <Route path="/Cyclone" element={<Cyclone />} />
        <Route path="/Meltingice" element={<Meltingice />} />
        <Route path="/Sealevel" element={<Sealevel />} />
        <Route path="/Wildlife" element={<Wildlife />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;

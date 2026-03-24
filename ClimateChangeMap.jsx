import React, { useState } from 'react';
import '../styles/ClimateChangeMap.css';
import { useNavigate } from 'react-router-dom';  // Correct import
import sealevel from './sealevel';
import Meltingice from './meltingice';

function ClimateChangeMap() {
    const [isEarth, setIsEarth] = useState(false);
    const [isIndia, setIsIndia] = useState(false);
    const navigate = useNavigate();  // Correct usage

    const handleClick = () => {
        setIsEarth(!isEarth);
        setIsIndia(!isIndia);
    };

    const wildlife = () => {
        navigate("/Wildlife");  
    };
const sealevel = () => {
    navigate("/Sealevel");  
};
const meltingice = () => {
    navigate("/Meltingice");  
};
const flood = () => {
    navigate("/Flood");  
};
const cyclone = () => {
    navigate("/Cyclone");  
};
const drought = () => {
    navigate("/Drought");  
};
    return (
        <div>
            <img src="/images/EarthMap.png" alt="Climate Change Map" className="Earth" />
            <img src="/images/hero.png" alt="hero" className="Hero" />
            <img src="/images/gemin_dog.png" alt="Climate" className="Boy" />

            <div className="clickable_area" onClick={handleClick} />

            {isEarth && (
                <div>
                    <img src="/images/IndiaMap.png" alt="India Map" className="IndiaMap" />
                    <img src="/images/gemin_dog.png" alt="Climate" className="Boy1" />
                    <div className="boy1_text">
                        Ohhh! In India: <br />
                        🏔 Himalayas: Melting glaciers and ice sheets ❄️ <br />
                        🌊 Coastal regions: Rising sea levels, flooding, cyclones 🌪️ <br />
                        ☀️ Central & western states: Severe droughts 🔥 <br />
                        🐘 Forested areas: Wildlife loss 🦏 <br />
                        🌧️ Northeast: Flooding 🚣‍♂️ <br />
                        🏝 Islands: Sea-level rise and storms ⛈️
                    </div>
                </div>
            )}

            {!isIndia && (
                <div>
                    <p className="Hero_1">
                        🏔 Antarctica: Melting glaciers and ice sheets ❄️ <br />
                        🌊 Coastal areas: Rising sea levels, flooding 🌪️<br />
                        🌍 Tropics: Cyclones, hurricanes 🌬️ <br />
                        🏜 Africa, Australia: Severe droughts 🔥<br />
                        🐼 Forests: Wildlife loss 🦏<br />
                        🌧 Asia: Flooding 🚣‍♂️<br />
                        🏝 Islands: Sea-level rise and storms ⛈️
                    </p>
                    <p className="Boy_1">
                        Ohh! WHAT ABOUT OUR INDIA ?🌍
                    </p>
                </div>
            )}

            <div className='clickable_area1' onClick={wildlife} />
            <div className='clickable_area2' onClick={sealevel}/>
            <div className='clickable_area3' onClick={meltingice}/>
            <div className='clickable_area4' onClick={flood}/>
            <div className='clickable_area5' onClick={cyclone}/>
            <div className='clickable_area6' onClick={drought}/>
        </div>
    );
}

export default ClimateChangeMap;

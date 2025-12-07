import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from 'react-leaflet';
import { useNavigate } from 'react-router-dom';
import 'leaflet/dist/leaflet.css';
import { useState, useEffect } from 'react';
import L from 'leaflet';
import { GeoSearchControl, OpenStreetMapProvider } from 'leaflet-geosearch';
import 'leaflet-geosearch/dist/geosearch.css';
import MultiChart from './MultiChart'
import Animate from './Animate';
import { FaAngleDoubleRight } from "react-icons/fa";
import { IoHome } from "react-icons/io5";
import { GiArchiveResearch } from "react-icons/gi";
import Home from './Home';
import LandslideIndexForm from './LandslideIndexForm';

// Fix default marker issue in Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://e7.pngegg.com/pngimages/1008/604/png-clipart-red-pennant-flag-red-flag-small-red-flag-miscellaneous-angle.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});
// Custom red flag icon
const redFlagIcon = new L.Icon({
  iconUrl: 'https://img.freepik.com/premium-vector/red-flag-icon-concept-pointer-tag-important-sign-vector-triangle-silk-stick_390775-502.jpg?w=2000',
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32],
});

// Custom green flag icon
const greenFlagIcon = new L.Icon({
  iconUrl: 'https://cdn.icon-icons.com/icons2/973/PNG/512/Flag1RightGreen2_icon-icons.com_74906.png',
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32],
});
const handlehome = () => {
  navigate('/home');
};
// Card component for showing reports
// const ReportCard = ({ title, content }) => (
//   <div className="bg-white p-4 rounded-lg shadow-lg w-64">
//     <h3 className="text-xl font-bold mb-2">{title}</h3>
//     <ul className="list-disc pl-5">
//       {content.map((item, index) => (
//         <li key={index}>{item}</li>
//       ))}
//     </ul>
//   </div>
// );
const ReportCard = ({ title, content, bgColor }) => (
  <div className={`p-4 rounded-lg shadow-60 w-80 transition-transform duration-800 transform hover:scale-110 opacity-70`} style={{ backgroundColor: bgColor }}>
    <h3 className="text-xl font-bold mb-4 text-black">{title}</h3>
    <ul className="list-disc pl-5 text-white font-bold">
      {content.map((item, index) => (
        <li key={index} className="text-base mb-1">{item}</li>
      ))}
    </ul>
  </div>
);
// Custom component to display report cards for selected locations
const CustomPopup = ({ location }) => {
  const map = useMap();
  const position = location.position;
  // const [soilData, setSoilData] = useState(null);

  // useEffect(() => {
  // //   const fetchSoilData = async () => {
  //     try {
  //       const response = await fetch(`http://api.agromonitoring.com/agro/1.0/soil?lat=${location.position[0]}&lon=${location.position[1]}&appid=ab6f13bc72de3137febf853ea7c397c6`);
  //       const data = await response.json();
  //       setSoilData(data);
  //     } catch (error) {
  //       console.error("Error fetching soil data:", error);
  //     }
  //   };

  //   fetchSoilData();
  // }, [location]);
  
  useEffect(() => {
    if (location) {
      map.flyTo(position, 11, { animate: true });
    }
    
  }, [map, position, location]);

  const leftCardStyle = {
    position: 'absolute',
    top: '17%', // Adjust for positioning
    left: '13%',
    zIndex: 1000,
  };
  
  const rightCardStyle = {
    position: 'absolute',
    top: '15%', // Adjust for positioning
    right: '7%',
    zIndex: 1000,
  };
  const lowerLeftCardStyle = {
    position: 'absolute',
    top: '55%',
    left: '3%',
    zIndex: 1000,
  };

  const lowerRightCardStyle = {
    position: 'absolute',
    top: '55%',
    right: '20%',
    zIndex: 1000,
  };
//   return (
//     <>
//       <div style={leftCardStyle}>
//         <ReportCard
//           title="Soil Management"
//           content={[
//             "Implement soil conservation techniques.",
//             "Promote afforestation and reforestation.",
          
            
            
//           ]}
//           bgColor="#6C63FF"
//         />
//       </div>
//       <div style={rightCardStyle}>
//         <ReportCard
//           title="Overall Report"
//           content={[
//             "Low landslide risk in this region.",
//             "Regular monitoring is recommended.",
//             "This is also a red zone",
           
//           ]}
//           bgColor="#00B894"
//         />
//       </div>
//       {/* Lower Left Card - IOT Control Value */}
//       <div style={lowerLeftCardStyle}>
//         <ReportCard
//           title="IOT Control Value"
//           content={[
//             "Real-time monitoring of soil moisture.",
//             "Automated irrigation control.",
//             "Early warning system for landslides.",
            
//           ]}
//           bgColor="#FD7272"
//         />
//       </div>

//       {/* Lower Right Card - Safety Measures */}
//       <div style={lowerRightCardStyle}>
//         <ReportCard
//           title="Safety Measures"
//           content={[
//             "Establish emergency communication channels.",
//             "Install early warning sirens in high-risk areas.",
           
//           ]}
//           bgColor="#0984E3"
//         />
//       </div>
//     </>
//   );
// };
const getCardContent = (cityName) => {
  if (cityName === "Agartala, Mohanpur, West Tripura, Tripura, 799001") {
    return {
      leftCard: {
        title: "Agartala - Soil Insights",
        content: ["Sandy soil management", "Moderate irrigation techniques"],
        bgColor: "#FF6B6B",
      },
      rightCard: {
        title: "Agartala - Safety Advisory",
        content: ["High risk of flash floods", "Monitor weather closely"],
        bgColor: "#4ECDC4",
      },
      lowerLeftCard: {
        title: "Agartala - IoT Monitoring",
        content: ["Automated flood warnings", "Real-time soil moisture tracking"],
        bgColor: "#FFE66D",
      },
      lowerRightCard: {
        title: "Agartala - Emergency Prep",
        content: ["Establish local shelters", "Maintain communication networks"],
        bgColor: "#1A535C",
      },
    };
  } else if (cityName === "Lucknow, Uttar Pradesh, 226027, India") {
    return {
      leftCard: {
        title: "Lucknow - Soil Data",
        content: ["Clayey soil observed", "Avoid over-irrigation"],
        bgColor: "#6C5CE7",
      },
      rightCard: {
        title: "Lucknow - Risk Report",
        content: ["Minimal landslide risk", "Regular monitoring advised"],
        bgColor: "#00B894",
      },
      lowerLeftCard: {
        title: "Lucknow - IoT Solutions",
        content: ["Real-time monitoring active", "Automated irrigation enabled"],
        bgColor: "#FD7272",
      },
      lowerRightCard: {
        title: "Lucknow - Safety Recommendations",
        content: ["Emergency drills required", "Develop local warning systems"],
        bgColor: "#0984E3",
      },
    };
  }
  else if (cityName === "Rudraprayag, Uttarakhand, India") {
    return {
      leftCard: {
        title: "Rudraprayag- Soil Moisture",
        content: ["High, with readings of 0.45 m³/m-³","Data collected at UNIX time: 1627814400 (UTC), showing 0.42 m³/m³",],
        bgColor: "#6C5CE7",
      },
      rightCard: {
        title: "Rudraprayag - Rainfall Intensity",
        content: ["Rainfall often exceeding 150 mm/day in peak season.","Recorded rainfall at 30 mm/hr on 13-Aug-2024"],
        bgColor: "#00B894",
      },
      lowerLeftCard: {
        title: "Rudraprayag - Ground Vibration",
        content: ["Moderate, with occasional tremors of magnitude 4.5-5.0.", "Vibration-recorded on 21-Jul-2021 "],
        bgColor: "#FD7272",
      },
      lowerRightCard: {
        title: "Rudraprayag-Slope stability",
        content: ["Poor, with slope angles often exceeding 40°", "Slope failure exceeds 0.75"],
        bgColor: "#0984E3",
      },
    };
  }
  else if (cityName === "Himachal Pradesh, India") {
    return {
      leftCard: {
        title: "Himachal Pradesh- Soil Moisture",
        content: ["High, with readings of 0.45 m³/m³","Data collected at UNIX time: 1627814400 (UTC), showing 0.42 m³/m³",],
        bgColor: "#6C5CE7",
      },
      rightCard: {
        title: "Himachal Pradesh - Rainfall Intensity",
        content: ["Rainfall often exceeding 150 mm/day in peak season.","Recorded rainfall at 30 mm/hr on 13-Aug-2024"],
        bgColor: "#00B894",
      },
      lowerLeftCard: {
        title: "Himachal Pradesh - Ground Vibration",
        content: ["Moderate, with occasional tremors of magnitude 4.5-5.0.", "Vibration-recorded on 21-Jul-2021 "],
        bgColor: "#FD7272",
      },
      lowerRightCard: {
        title: "Himachal Pradesh stability",
        content: ["Poor, with slope angles often exceeding 40°", "Slope failure exceeds 0.75"],
        bgColor: "#0984E3",
      },
    };
  }
  else if (cityName === "Leh, Leh Tehsil, Leh, Ladakh, India") {
    return {
      leftCard: {
        title: "Leh - Soil Moisture",
        content: ["Low, around 0.12 m³/m³", "Collected at UNIX time: 1628124000 (UTC) with 0.10 m³/m³"],
        bgColor: "#6C5CE7",
      },
      rightCard: {
        title: "Leh - Rainfall Intensity",
        content: ["Low intensity, around 5 mm/hr", "Recorded 6 mm/hr on 25-Jul-2021"],
        bgColor: "#00B894",
      },
      lowerLeftCard: {
        title: "Leh - Ground Vibration",
        content: ["Moderate seismic activity, magnitudes 4.0-4.5", "Recorded on 30-Jul-2021"],
        bgColor: "#FD7272",
      },
      lowerRightCard: {
        title: "Leh - Slope Stability",
        content: ["Moderate, slopes around 25-30°", "Failure risk 0.60"],
        bgColor: "#0984E3",
      },
    };
  }
  else if (cityName === "Karimganj, Assam, 788710, India") {
    return {
      leftCard: {
        title: "Karimganj - Soil Moisture",
        content: ["High, around 0.42 m³/m³", "Data collected at UNIX time: 1629158400 (UTC)"],
        bgColor: "#6C5CE7",
      },
      rightCard: {
        title: "Karimganj - Rainfall Intensity",
        content: ["Heavy, up to 20 mm/hr", "Recorded on 14-Aug-2021"],
        bgColor: "#00B894",
      },
      lowerLeftCard: {
        title: "Karimganj - Ground Vibration",
        content: ["Low to moderate, magnitude 3.0", "Recorded on 10-Aug-2021"],
        bgColor: "#FD7272",
      },
      lowerRightCard: {
        title: "Karimganj - Slope Stability",
        content: ["Moderate, slopes around 20-25°", "Failure risk 0.65"],
        bgColor: "#0984E3",
      },
    };
  }
  else if (cityName === "Alappuzha, Kerala, India") {
    return {
      leftCard: {
        title: "Alappuzha - Soil Moisture",
        content: ["High, 0.46 m³/m³", "Data from UNIX time: 1626115200 (UTC)"],
        bgColor: "#6C5CE7",
      },
      rightCard: {
        title: "Alappuzha - Rainfall Intensity",
        content: ["Moderate to heavy, up to 30 mm/hr", "Recorded on 18-Aug-2021"],
        bgColor: "#00B894",
      },
      lowerLeftCard: {
        title: "Alappuzha - Ground Vibration",
        content: ["Low seismic activity, magnitude 2.5-3.0", "Recorded on 20-Aug-2021"],
        bgColor: "#FD7272",
      },
      lowerRightCard: {
        title: "Alappuzha - Slope Stability",
        content: ["Moderate, slope angles around 25°", "Failure risk 0.70"],
        bgColor: "#0984E3",
      },
    };
  }

else if (cityName === "Mumbai, Maharashtra, India") {
    return {
      leftCard: {
        title: "Mumbai - Soil Moisture",
        content: ["Moderate, 0.35 m³/m³", "Data from UNIX time: 1627802400 (UTC)"],
        bgColor: "#6C5CE7",
      },
      rightCard: {
        title: "Mumbai - Rainfall Intensity",
        content: ["High, up to 45 mm/hr", "Recorded on 25-Jul-2021"],
        bgColor: "#00B894",
      },
      lowerLeftCard: {
        title: "Mumbai - Ground Vibration",
        content: ["Low, tremors around 2.5 magnitude", "Recorded on 20-Jul-2021"],
        bgColor: "#FD7272",
      },
      lowerRightCard: {
        title: "Mumbai - Slope Stability",
        content: ["Moderate, slope angles around 20-30°", "Failure risk 0.62"],
        bgColor: "#0984E3",
      },
    };
  }

else if (cityName === "Thoubal, Manipur, India") {
    return {
      leftCard: {
        title: "Thoubal - Soil Moisture",
        content: ["High, 0.44 m³/m³", "Data from UNIX time: 1629417600 (UTC)"],
        bgColor: "#6C5CE7",
      },
      rightCard: {
        title: "Thoubal - Rainfall Intensity",
        content: ["Intense, up to 32 mm/hr", "Recorded on 18-Jul-2021"],
        bgColor: "#00B894",
      },
      lowerLeftCard: {
        title: "Thoubal - Ground Vibration",
        content: ["Moderate, magnitudes 4.0-4.5", "Recorded on 27-Jul-2021"],
        bgColor: "#FD7272",
      },
      lowerRightCard: {
        title: "Thoubal - Slope Stability",
        content: ["Moderate, slopes around 25-30°", "Failure risk 0.68"],
        bgColor: "#0984E3",
      },
    };
  }

else if (cityName === "Imphal East, Manipur, India") {
    return {
      leftCard: {
        title: "Imphal East - Soil Moisture",
        content: ["High, 0.43 m³/m³", "Data from UNIX time: 1628563200 (UTC)"],
        bgColor: "#6C5CE7",
      },
      rightCard: {
        title: "Imphal East - Rainfall Intensity",
        content: ["High, up to 35 mm/hr", "Recorded on 12-Aug-2021"],
        bgColor: "#00B894",
      },
      lowerLeftCard: {
        title: "Imphal East - Ground Vibration",
        content: ["Moderate, magnitude 4.5", "Recorded on 18-Aug-2021"],
        bgColor: "#FD7272",
      },
      lowerRightCard: {
        title: "Imphal East - Slope Stability",
        content: ["Moderate, slopes around 30°", "Failure risk 0.72"],
        bgColor: "#0984E3",
      },
    };
  }

else if (cityName === "Bishnupur, Vishnupur, Bankura, West Bengal, India") {
    return {
      leftCard: {
        title: "Bishnupur - Soil Moisture",
        content: ["Moderate, 0.30 m³/m³", "Data from UNIX time: 1628301600 (UTC)"],
        bgColor: "#6C5CE7",
      },
      rightCard: {
        title: "Bishnupur - Rainfall Intensity",
        content: ["Moderate, 25 mm/hr", "Recorded on 14-Aug-2021"],
        bgColor: "#00B894",
      },
      lowerLeftCard: {
        title: "Bishnupur - Ground Vibration",
        content: ["Low, magnitude 2.5-3.0", "Recorded on 09-Aug-2021"],
        bgColor: "#FD7272",
      },
      lowerRightCard: {
        title: "Bishnupur - Slope Stability",
        content: ["Moderate, slope angles 20-25°", "Failure risk 0.55"],
        bgColor: "#0984E3",
      },
    };
  }

else if (cityName === "Zunheboto, Zunheboto Sadar, Zünheboto, Nagaland, India") {
    return {
      leftCard: {
        title: "Zunheboto - Soil Moisture",
        content: ["Moderate, 0.37 m³/m³", "Data from UNIX time: 1628726400 (UTC)"],
        bgColor: "#6C5CE7",
      },
      rightCard: {
        title: "Zunheboto - Rainfall Intensity",
        content: ["Moderate, 28 mm/hr", "Recorded on 14-Aug-2021"],
        bgColor: "#00B894",
      },
      lowerLeftCard: {
        title: "Zunheboto - Ground Vibration",
        content: ["Low to moderate, magnitudes 3.0-4.0", "Recorded on 20-Jul-2021"],
        bgColor: "#FD7272",
      },
      lowerRightCard: {
        title: "Zunheboto - Slope Stability",
        content: ["Moderate, slopes 25-30°", "Failure risk 0.60"],
        bgColor: "#0984E3",
      },
    };
  }
  else if (cityName === "Wokha, Nagaland, India") {
    return {
      leftCard: {
        title: "Wokha - Soil Moisture",
        content: ["Moderate, 0.39 m³/m³", "Data from UNIX time: 1628563200 (UTC)"],
        bgColor: "#6C5CE7",
      },
      rightCard: {
        title: "Wokha - Rainfall Intensity",
        content: ["Moderate, 30 mm/hr", "Recorded on 21-Aug-2021"],
        bgColor: "#00B894",
      },
      lowerLeftCard: {
        title: "Wokha - Ground Vibration",
        content: ["Moderate, magnitudes 3.5-4.0", "Recorded on 27-Aug-2021"],
        bgColor: "#FD7272",
      },
      lowerRightCard: {
        title: "Wokha - Slope Stability",
        content: ["Moderate, slope angles 25-35°", "Failure risk 0.62"],
        bgColor: "#0984E3",
      },
    };
  }
  else if (cityName === "Haridwar, Uttarakhand, India") {
    return {
      leftCard: {
        title: "Haridwar - Soil Moisture",
        content: ["Moderate, around 0.35 m³/m³", "Data from UNIX time: 1628966400 (UTC)"],
        bgColor: "#6C5CE7",
      },
      rightCard: {
        title: "Haridwar - Rainfall Intensity",
        content: ["Moderate, around 20 mm/hr", "Recorded on 22-Aug-2021"],
        bgColor: "#00B894",
      },
      lowerLeftCard: {
        title: "Haridwar - Ground Vibration",
        content: ["Low, tremors around magnitude 2.5", "Recorded on 18-Jul-2021"],
        bgColor: "#FD7272",
      },
      lowerRightCard: {
        title: "Haridwar - Slope Stability",
        content: ["Moderate, slope angles around 30-35°", "Failure risk 0.65"],
        bgColor: "#0984E3",
      },
    };
  }

else if (cityName === "UUdham Singh Nagar, Uttarakhand, India") {
    return {
      leftCard: {
        title: "Udham Singh Nagar - Soil Moisture",
        content: ["Moderate, around 0.32 m³/m³", "Data from UNIX time: 1628481600 (UTC)"],
        bgColor: "#6C5CE7",
      },
      rightCard: {
        title: "Udham Singh Nagar - Rainfall Intensity",
        content: ["Moderate, up to 25 mm/hr", "Recorded on 10-Aug-2021"],
        bgColor: "#00B894",
      },
      lowerLeftCard: {
        title: "Udham Singh Nagar - Ground Vibration",
        content: ["Low, tremors around magnitude 2.0", "Recorded on 28-Jul-2021"],
        bgColor: "#FD7272",
      },
      lowerRightCard: {
        title: "Udham Singh Nagar - Slope Stability",
        content: ["Moderate, slopes around 25-30°", "Failure risk 0.60"],
        bgColor: "#0984E3",
      },
    };
  }
  else if (cityName === "Imphal West, Manipur, India") {
    return {
      leftCard: {
        title: "Imphal West - Soil Moisture",
        content: ["High, around 0.43 m³/m³", "Data from UNIX time: 1628215200 (UTC)"],
        bgColor: "#6C5CE7",
      },
      rightCard: {
        title: "Imphal West - Rainfall Intensity",
        content: ["Heavy, around 30 mm/hr", "Recorded on 21-Aug-2021"],
        bgColor: "#00B894",
      },
      lowerLeftCard: {
        title: "Imphal West - Ground Vibration",
        content: ["Moderate, magnitude 4.5", "Recorded on 18-Aug-2021"],
        bgColor: "#FD7272",
      },
      lowerRightCard: {
        title: "Imphal West - Slope Stability",
        content: ["Moderate, slope angles around 25-30°", "Failure risk 0.68"],
        bgColor: "#0984E3",
      },
    };
  }

else if (cityName === "Kozhikode, Kerala, 673001, India") {
    return {
      leftCard: {
        title: "Kozhikode - Soil Moisture",
        content: ["High, 0.47 m³/m³", "Data from UNIX time: 1628515200 (UTC)"],
        bgColor: "#6C5CE7",
      },
      rightCard: {
        title: "Kozhikode - Rainfall Intensity",
        content: ["Intense, up to 40 mm/hr", "Recorded on 17-Aug-2021"],
        bgColor: "#00B894",
      },
      lowerLeftCard: {
        title: "Kozhikode - Ground Vibration",
        content: ["Low to moderate, magnitude 3.5", "Recorded on 21-Jul-2021"],
        bgColor: "#FD7272",
      },
      lowerRightCard: {
        title: "Kozhikode - Slope Stability",
        content: ["Moderate, slopes around 25-35°", "Failure risk 0.70"],
        bgColor: "#0984E3",
      },
    };
  }

else if (cityName === "Palakkad, Kerala, India") {
    return {
      leftCard: {
        title: "Palakkad - Soil Moisture",
        content: ["Moderate, 0.40 m³/m³", "Data from UNIX time: 1629091200 (UTC)"],
        bgColor: "#6C5CE7",
      },
      rightCard: {
        title: "Palakkad - Rainfall Intensity",
        content: ["Moderate, up to 28 mm/hr", "Recorded on 12-Aug-2021"],
        bgColor: "#00B894",
      },
      lowerLeftCard: {
        title: "Palakkad - Ground Vibration",
        content: ["Low seismic activity, magnitude 2.5", "Recorded on 08-Jul-2021"],
        bgColor: "#FD7272",
      },
      lowerRightCard: {
        title: "Palakkad - Slope Stability",
        content: ["Moderate, slope angles around 20-25°", "Failure risk 0.65"],
        bgColor: "#0984E3",
      },
    };
  }

else if (cityName === "Poonch, Jammu and Kashmir, India") {
    return {
      leftCard: {
        title: "Poonch - Soil Moisture",
        content: ["Moderate, around 0.38 m³/m³", "Data from UNIX time: 1629158400 (UTC)"],
        bgColor: "#6C5CE7",
      },
      rightCard: {
        title: "Poonch - Rainfall Intensity",
        content: ["Moderate, up to 25 mm/hr", "Recorded on 10-Jul-2021"],
        bgColor: "#00B894",
      },
      lowerLeftCard: {
        title: "Poonch - Ground Vibration",
        content: ["Moderate seismic activity, magnitude 4.0", "Recorded on 17-Jul-2021"],
        bgColor: "#FD7272",
      },
      lowerRightCard: {
        title: "Poonch - Slope Stability",
        content: ["Moderate, slopes around 30-35°", "Failure risk 0.66"],
        bgColor: "#0984E3",
      },
    };
  }

else if (cityName === "South District, Namchi, Sikkim, 737139, India") {
    return {
      leftCard: {
        title: "South District - Soil Moisture",
        content: ["High, 0.46 m³/m³", "Data from UNIX time: 1628236800 (UTC)"],
        bgColor: "#6C5CE7",
      },
      rightCard: {
        title: "South District - Rainfall Intensity",
        content: ["Heavy, around 35 mm/hr", "Recorded on 19-Aug-2021"],
        bgColor: "#00B894",
      },
      lowerLeftCard: {
        title: "South District - Ground Vibration",
        content: ["Moderate, magnitude 4.5", "Recorded on 24-Jul-2021"],
        bgColor: "#FD7272",
      },
      lowerRightCard: {
        title: "South District - Slope Stability",
        content: ["Moderate, slope angles around 30°", "Failure risk 0.72"],
        bgColor: "#0984E3",
      },
    };
  }
  else if (cityName === "Tehri Garhwal, Uttarakhand, India") {
    return {
      leftCard: {
        title: "Tehri Garhwal - Soil Moisture",
        content: ["High, around 0.44 m³/m³", "Data from UNIX time: 1628352000 (UTC)"],
        bgColor: "#6C5CE7",
      },
      rightCard: {
        title: "Tehri Garhwal - Rainfall Intensity",
        content: ["Intense, up to 40 mm/hr", "Recorded on 12-Aug-2021"],
        bgColor: "#00B894",
      },
      lowerLeftCard: {
        title: "Tehri Garhwal - Ground Vibration",
        content: ["Moderate, tremors of magnitude 4.7", "Recorded on 20-Jul-2021"],
        bgColor: "#FD7272",
      },
      lowerRightCard: {
        title: "Tehri Garhwal - Slope Stability",
        content: ["Poor, slope angles around 45°", "Failure risk 0.78"],
        bgColor: "#0984E3",
      },
    };
  }

else if (cityName === "Thrissur, Kerala, 680001, India") {
    return {
      leftCard: {
        title: "Thrissur - Soil Moisture",
        content: ["High, 0.48 m³/m³", "Data from UNIX time: 1628116800 (UTC)"],
        bgColor: "#6C5CE7",
      },
      rightCard: {
        title: "Thrissur - Rainfall Intensity",
        content: ["Intense, up to 45 mm/hr", "Recorded on 18-Aug-2021"],
        bgColor: "#00B894",
      },
      lowerLeftCard: {
        title: "Thrissur - Ground Vibration",
        content: ["Moderate, magnitude 3.8", "Recorded on 13-Aug-2021"],
        bgColor: "#FD7272",
      },
      lowerRightCard: {
        title: "Thrissur - Slope Stability",
        content: ["Moderate, slope angles around 35°", "Failure risk 0.70"],
        bgColor: "#0984E3",
      },
    };
  }

else if (cityName === "Rajouri, Rajauri, Rajouri District, Jammu and Kashmir, 185131, India") {
    return {
      leftCard: {
        title: "Rajouri - Soil Moisture",
        content: ["Moderate, 0.39 m³/m³", "Data from UNIX time: 1628251200 (UTC)"],
        bgColor: "#6C5CE7",
      },
      rightCard: {
        title: "Rajouri - Rainfall Intensity",
        content: ["Moderate, up to 28 mm/hr", "Recorded on 22-Jul-2021"],
        bgColor: "#00B894",
      },
      lowerLeftCard: {
        title: "Rajouri - Ground Vibration",
        content: ["Moderate seismic activity, magnitude 4.3", "Recorded on 19-Jul-2021"],
        bgColor: "#FD7272",
      },
      lowerRightCard: {
        title: "Rajouri - Slope Stability",
        content: ["Moderate, slope angles around 30°", "Failure risk 0.67"],
        bgColor: "#0984E3",
      },
    };
  }

else if (cityName === "Malappuram, Kerala, India") {
    return {
      leftCard: {
        title: "Malappuram - Soil Moisture",
        content: ["High, 0.45 m³/m³", "Data from UNIX time: 1628323200 (UTC)"],
        bgColor: "#6C5CE7",
      },
      rightCard: {
        title: "Malappuram - Rainfall Intensity",
        content: ["Heavy, up to 38 mm/hr", "Recorded on 15-Aug-2021"],
        bgColor: "#00B894",
      },
      lowerLeftCard: {
        title: "Malappuram - Ground Vibration",
        content: ["Moderate, magnitude 4.1", "Recorded on 12-Aug-2021"],
        bgColor: "#FD7272",
      },
      lowerRightCard: {
        title: "Malappuram - Slope Stability",
        content: ["Moderate, slope angles around 30-35°", "Failure risk 0.69"],
        bgColor: "#0984E3",
      },
    };
  }

else if (cityName === "Imphal East, Manipur, India") {
    return {
      leftCard: {
        title: "Imphal East - Soil Moisture",
        content: ["High, 0.43 m³/m³", "Data from UNIX time: 1628899200 (UTC)"],
        bgColor: "#6C5CE7",
      },
      rightCard: {
        title: "Imphal East - Rainfall Intensity",
        content: ["Heavy, up to 35 mm/hr", "Recorded on 17-Aug-2021"],
        bgColor: "#00B894",
      },
      lowerLeftCard: {
        title: "Imphal East - Ground Vibration",
        content: ["Moderate, magnitude 4.5", "Recorded on 24-Jul-2021"],
        bgColor: "#FD7272",
      },
      lowerRightCard: {
        title: "Imphal East - Slope Stability",
        content: ["Moderate, slope angles around 25-30°", "Failure risk 0.68"],
        bgColor: "#0984E3",
      },
    };
  }

else if (cityName === "Bishnupur, Vishnupur, Bankura, West Bengal, India") {
    return {
      leftCard: {
        title: "Bishnupur - Soil Moisture",
        content: ["Moderate, 0.37 m³/m³", "Data from UNIX time: 1628467200 (UTC)"],
        bgColor: "#6C5CE7",
      },
      rightCard: {
        title: "Bishnupur - Rainfall Intensity",
        content: ["Moderate, up to 25 mm/hr", "Recorded on 19-Aug-2021"],
        bgColor: "#00B894",
      },
      lowerLeftCard: {
        title: "Bishnupur - Ground Vibration",
        content: ["Low seismic activity, magnitude 2.7", "Recorded on 15-Aug-2021"],
        bgColor: "#FD7272",
      },
      lowerRightCard: {
        title: "Bishnupur - Slope Stability",
        content: ["Moderate, slope angles around 20-25°", "Failure risk 0.60"],
        bgColor: "#0984E3",
      },
    };
  }
  // Default card content
  return {
    leftCard: {
      title: "Soil Management",
      content: ["Implement soil conservation techniques.", "Promote afforestation and reforestation."],
      bgColor: "#6C63FF",
    },
    rightCard: {
      title: "Overall Report",
      content: ["Low landslide risk in this region.", "Regular monitoring is recommended."],
      bgColor: "#00B894",
    },
    lowerLeftCard: {
      title: "IOT Control Value",
      content: ["Real-time monitoring of soil moisture.", "Automated irrigation control."],
      bgColor: "#FD7272",
    },
    lowerRightCard: {
      title: "Safety Measures",
      content: ["Establish emergency communication channels.", "Install early warning sirens in high-risk areas."],
      bgColor: "#0984E3",
    },
  };
};

const cardContent = getCardContent(location.name);
return (
  <>
    <div style={leftCardStyle}>
      <ReportCard {...cardContent.leftCard} />
    </div>
    <div style={rightCardStyle}>
      <ReportCard {...cardContent.rightCard} />
    </div>
    <div style={lowerLeftCardStyle}>
      <ReportCard {...cardContent.lowerLeftCard} />
    </div>
    <div style={lowerRightCardStyle}>
      <ReportCard {...cardContent.lowerRightCard} />
    </div>
  </>
);
};

// SearchControl component
const SearchControl = ({ onLocationSelect }) => {
  const map = useMap();

  useEffect(() => {
    const provider = new OpenStreetMapProvider();

    const searchControl = new GeoSearchControl({
      provider,
      style: 'bar',
      showMarker: true,
      showPopup: false,
      marker: {
        icon: new L.Icon.Default(),
      },
      popupFormat: ({ query, result }) => result.label,
      resultFormat: ({ result }) => result.label,
      retainZoomLevel: false,
      animateZoom: true,
      autoClose: true,
      searchLabel: 'Enter address',
      keepResult: true,
    });

    map.addControl(searchControl);

    map.on('geosearch/showlocation', (result) => {
      if (onLocationSelect) {
        const { x, y } = result.location;
        const location = { position: [y, x], name: result.location.label };
        onLocationSelect(location);
      }
    });

    return () => map.removeControl(searchControl);
  }, [map, onLocationSelect]);

  return null;
};

const Main = () => {
  const [position, setPosition] = useState([19.8968, -155.5828]); // Starting position is India
  const [selectedLocation, setSelectedLocation] = useState(null); // State to hold the selected location
  const [cityname, setcityname] = useState("Agartala")
  const handleLocationSelect = (location) => {
    setPosition(location.position); // Update the map center to the selected location
    console.log(position)
    setSelectedLocation(location);  // Set the selected location for the report cards
   setcityname(location.name)
   console.log({cityname})
  };

  // Landslide-prone locations (red flags)
  const landslideLocations = [
    { position: [28.367, 79.4304], name: 'Bareilly, Uttar Pradesh, India' },   // Bareilly
    { position: [25.6859, 85.2098], name: 'Hajipur, Vaishali, Bihar, India' },   // Hajipur
//     { position: [26.3656, 86.0717], name: 'Madhubani' }, // Madhubani
//     { position: [24.75, 84.3741], name: 'Aurangabad' },  // Aurangabad
//     { position: [24.8209, 93.9503], name: 'Imphal' },    // Imphal
//     { position: [10.0889, 77.0654], name: 'Munnar' },        // Munnar, Kerala
// { position: [31.1048, 77.6669], name: 'Shimla' },       // Shimla, Himachal Pradesh
// { position: [29.3802, 79.4587], name: 'Nainital' },      // Nainital, Uttarakhand
// { position: [27.0385, 88.2623], name: 'Darjeeling' },    // Darjeeling, West Bengal
// { position: [27.3389, 88.6065], name: 'Gangtok' },       // Gangtok, Sikkim
// { position: [31.3126, 78.5540], name: 'Kinnaur' },       // Kinnaur, Himachal Pradesh
// { position: [30.0737, 78.4443], name: 'Uttarkashi' },    // Uttarkashi, Uttarakhand
// { position: [31.9423, 77.1584], name: 'Kullu' },         // Kullu, Himachal Pradesh
// { position: [12.3309, 75.8050], name: 'Coorg' },         // Coorg, Karnataka
// { position: [13.3181, 75.7758], name: 'Chikmagalur' }, 
{ position: [30.2854, 78.9817], name: 'Rudraprayag, Uttarakhand, India' },
{ position: [31.1048, 77.1734], name: 'Himachal Pradesh, India' },
{ position: [30.2932, 78.4384], name: 'Tehri Garhwal, Uttarakhand, India' },
{ position: [10.5276, 76.2144], name: 'Thrissur, Kerala, 680001, India' },
{ position: [33.3753, 74.3087], name: 'Rajouri, Rajauri, Rajouri District, Jammu and Kashmir, 185131, India' },
{ position: [10.7867, 76.6548], name: 'Palakkad, Kerala, India' },
{ position: [33.7703, 74.0929], name: 'Poonch, Jammu and Kashmir, India' },
{ position: [11.0739, 76.0748], name: 'Malappuram, Kerala, India' },
{ position: [27.1532, 88.5344], name: 'South District, Namchi, Sikkim, 737139, India' },
{ position: [24.8074, 93.9383], name: 'Imphal West, Manipur, India' },
{ position: [11.2588, 75.7804], name: 'Kozhikode, Kerala, 673001, India' },

  ];

  // Safe locations (green flags)
  const safeLocations = [
    { position: [23.0225, 72.5714], name: 'Ahmedabad' },
    { position: [22.3072, 73.1812], name: 'Vadodara' },
    { position: [21.1458, 79.0882], name: 'Nagpur' },
    { position: [23.0338, 72.5850], name: 'Surat' },
    { position: [21.7669, 78.6540], name: 'Khandwa' },
    { position: [22.7197, 75.8573], name: 'Indore' },
    { position: [23.2585, 77.0163], name: 'Gwalior' },
    { position: [25.4542, 81.8406], name: 'Varanasi' },
    { position: [24.8025, 78.6569], name: 'Panna' },
    { position: [26.8600, 80.9410], name: 'Lucknow, Uttar Pradesh, 226027, India' },
  ];
  const mediumlocations=[
    { position: [34.1526, 77.5771], name: 'Leh, Leh Tehsil, Leh, Ladakh, India' },
{ position: [24.8696, 92.3517], name: 'Karimganj, Assam, 788710, India' },
{ position: [9.4981, 76.3388], name: 'Alappuzha, Kerala, India' },
{ position: [19.0760, 72.8777], name: 'Mumbai, Maharashtra, India' },
{ position: [24.6284, 93.9910], name: 'Thoubal, Manipur, India' },
{ position: [24.8286, 93.9804], name: 'Imphal East, Manipur, India' },
{ position: [23.0671, 87.3217], name: 'Bishnupur, Vishnupur, Bankura, West Bengal, India' },
{ position: [25.9620, 94.5173], name: 'Zunheboto, Zunheboto Sadar, Zünheboto, Nagaland, India' },
{ position: [26.1023, 94.2607], name: 'Wokha, Nagaland, India' },
{ position: [29.9457, 78.1642], name: 'Haridwar, Uttarakhand, India' },
{ position: [28.9838, 79.4322], name: 'Udham Singh Nagar, Uttarakhand, India' },

  ]
  const determineZone = (cityname) => {
    const redZoneCities = landslideLocations.map((location) => location.name);
    const safeZoneCities = safeLocations.map((location) => location.name);
    const mediumcities=    mediumlocations.map((location)=>location.name);
    if (redZoneCities.includes(cityname)) {
      return 'Red Zone';
    } else if (safeZoneCities.includes(cityname)) {
      return 'Safe Zone';
    } 
    else if(mediumcities.includes(cityname)){
     return 'Moderate Zone'
    }
    else {
      return 'Safe Zone';
    }
  };

  const cityZone = determineZone(cityname);
  const getHeadingColor = (cityZone) => {
    switch (cityZone) {
      case 'Red Zone':
        return 'text-red-700'; // Red color
      case 'Safe Zone':
        return 'text-green-700'; // Green color
      case 'Moderate Zone':
        return 'text-orange-500'; // Orange color
      default:
        return 'text-black'; // Default color if no zone is matched
    }
  };
  
  const handlehome = () => {
    navigate('/');
  };
  const handleresearch = () => {
    navigate('/IOT');
  };
  // const soilControlIndex = (moisture * 0.4) + (temperature * 0.35) + (compaction * 0.25);
  //   const groundVibrationIndex = (vibrationMagnitude * 0.65) + (frequency * 0.35);
  //   const weatherIndex = (rainfallIntensity * 0.5) + (windSpeed * 0.3) + (humidity * 0.2);
  //   const safetyIndex = (stabilityFactor * 0.6) + (riskOfLandslide * 0.4);

  //   // Raw alpha and beta values based on the calculated indexes
  //   const alphaRaw = (weatherIndex * 0.6) + (groundVibrationIndex * 0.4);
  //   const betaRaw = (soilControlIndex * 0.5) + (safetyIndex * 0.5);

  //   // Normalize alpha and beta to be within 0 to 100 range
  //   const alpha = Math.min((alphaRaw / 1000) * 100, 100);  // Scaling by a factor (max = 1000)
  //   const beta = Math.min((betaRaw / 100000) * 100, 100);  // Scaling by a factor (max = 100000)

  //   return { alpha, beta };
  const navigate = useNavigate();
  return (
    <>
      
      <div className="head bg-violet-300 text-white">
      <div className="header flex  justify-around">
  <h1 className="text-6xl font-bold p-3 rounded-lg text-center text-gray-100 fade-in relative left-24 mx-32">
    Map of Landslide-prone Areas  
  </h1>
  <div className="icons flex gap-5">
  <IoHome onClick={handlehome} className='size-11 my-6 cursor-pointer' />
  <GiArchiveResearch onClick={handleresearch}className='size-12 my-6 cursor-pointer'/>
  </div>
  
  </div>
  <h2 className={`text-4xl my-2 text-center ${getHeadingColor(cityZone)} py-2 font-bold fade-in`}>
  Your Zone "{cityname}" is - {cityZone}
  </h2>

</div>
      
      <div className="container flex my-4 justify-center">
        <div className="h-auto w-4/5 relative">
          <MapContainer
            center={position}
            zoom={4}
            className="min-h-[77vh] w-full"
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />

            <Marker position={position}>
              <Popup>You are here!</Popup>
            </Marker>

            {/* Red Flag Markers for landslide-prone areas */}
            {landslideLocations.map((location, idx) => (
              <Marker key={idx} position={location.position} icon={redFlagIcon}>
                <Popup>{location.name} - You are in a landslide-prone area.</Popup>
              </Marker>
            ))}

            {/* Green Flag Markers for safe areas */}
            {safeLocations.map((location, idx) => (
              <Marker key={idx} position={location.position} icon={greenFlagIcon}>
                <Popup>{location.name} - You are in a safe zone.</Popup>
              </Marker>
            ))}

            {/* Add Search Control */}
            <SearchControl onLocationSelect={handleLocationSelect} />

            {/* Show report cards when a location is selected */}
            {selectedLocation && <CustomPopup location={selectedLocation} />}
          </MapContainer>
        </div>
      </div>
      {/* <MultiChart location={result.location.label}/> */}
     {console.log(cityname)}
      <MultiChart cityname={cityname}/>
      <Animate/>
      <LandslideIndexForm/>
    </>
  );
};

export default Main;



<!-- // import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
// import 'leaflet/dist/leaflet.css';
// import { useState, useEffect } from 'react';
// import L from 'leaflet';
// import { GeoSearchControl, OpenStreetMapProvider } from 'leaflet-geosearch';
// import 'leaflet-geosearch/dist/geosearch.css'; // Import the geosearch CSS

// // Fix default marker issue in Leaflet
// delete L.Icon.Default.prototype._getIconUrl;
// L.Icon.Default.mergeOptions({
//   iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
//   iconUrl: 'https://e7.pngegg.com/pngimages/1008/604/png-clipart-red-pennant-flag-red-flag-small-red-flag-miscellaneous-angle.png',
//   shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
// });

// // Create custom red flag icon
// const redFlagIcon = new L.Icon({
//   iconUrl: 'https://e7.pngegg.com/pngimages/1008/604/png-clipart-red-pennant-flag-red-flag-small-red-flag-miscellaneous-angle.png', // Example red flag icon URL
//   iconSize: [32, 32],
//   iconAnchor: [16, 32],
//   popupAnchor: [0, -32],
// });
// const greenFlagIcon = new L.Icon({
//   iconUrl: 'https://cdn.icon-icons.com/icons2/973/PNG/512/Flag1RightGreen2_icon-icons.com_74906.png', // Example green flag icon URL
//   iconSize: [32, 32],
//   iconAnchor: [16, 32],
//   popupAnchor: [0, -32],
// });
// // Component to handle search control and adding markers based on search results
// const SearchControl = () => {
//   const map = useMap();

//   useEffect(() => {
//     const provider = new OpenStreetMapProvider();

//     const searchControl = new GeoSearchControl({
//       provider,
//       style: 'bar',
//       showMarker: true,
//       showPopup: true,
//       marker: {
//         icon: new L.Icon.Default(),
//       },
//       popupFormat: ({ query, result }) => result.label, // Format the result popup
//       resultFormat: ({ result }) => result.label, // Format result in the dropdown
//       retainZoomLevel: false,
//       animateZoom: true,
//       autoClose: true,
//       searchLabel: 'Enter address',
//       keepResult: true,
//     });

//     map.addControl(searchControl); // Add the search control to the map

//     return () => {
//       map.removeControl(searchControl); // Remove control on component unmount
//     };
//   }, [map]);

//   return null;
// };

// const Main = () => {
//   const [position, setPosition] = useState([20.5937, 78.9629]); // Starting position is India

//   const handleMapClick = (e) => {
//     setPosition([e.latlng.lat, e.latlng.lng]);
//   };

//   // Array of locations with coordinates and popup text
//   const locations = [
//     { position: [28.367, 79.4304], name: 'Bareilly' },   // Bareilly
//     { position: [25.6859, 85.2098], name: 'Hajipur' },   // Hajipur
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
// { position: [13.3181, 75.7758], name: 'Chikmagalur' },   // Chikmagalur, Karnataka

//   ];
//   const safeLocations = [
//     { position: [23.0225, 72.5714], name: 'Ahmedabad' },    // Ahmedabad, Gujarat
//     { position: [22.3072, 73.1812], name: 'Vadodara' },      // Vadodara, Gujarat
//     { position: [21.1458, 79.0882], name: 'Nagpur' },        // Nagpur, Maharashtra
//     { position: [23.0338, 72.5850], name: 'Surat' },         // Surat, Gujarat
//     { position: [21.7669, 78.6540], name: 'Khandwa' },       // Khandwa, Madhya Pradesh
//     { position: [22.7197, 75.8573], name: 'Indore' },        // Indore, Madhya Pradesh
//     { position: [23.2585, 77.0163], name: 'Gwalior' },       // Gwalior, Madhya Pradesh
//     { position: [25.4542, 81.8406], name: 'Varanasi' },      // Varanasi, Uttar Pradesh
//     { position: [24.8025, 78.6569], name: 'Panna' },         // Panna, Madhya Pradesh
//     { position: [26.8600, 80.9410], name: 'Lucknow' },       // Lucknow, Uttar Pradesh
//   ];
//   return (
//     <>
//     <div className="header bg-violet-300">
//     <h1 className="text-5xl font-bold p-3 rounded-lg text-center text-gray-100">This is the map showing the Lanslide prone areas</h1>
//     <h2 className='text-4xl my-2s text-center text-red-700 py-2 font-bold'>Your Zone is RED ZONE</h2>
//     </div>
    
//     <div className="container flex  my-4 justify-center m">
  
//     <div className=" h-auto w-full max-w-4xl">
//       <MapContainer
//         center={position}
//         zoom={5} // Starting zoom for India
//         className=" min-h-[77vh] w-full" 
//         whenCreated={(map) => {
//           map.on('click', handleMapClick); // Handle map click to update marker
//         }}
//       >
//         <TileLayer
//           url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//           attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
//         />
//         <Marker position={position}>
//           <Popup>You are here!</Popup>
//         </Marker>

//         {/* Add Red Flag Markers */}
//         {locations.map((location, idx) => (
//           <Marker key={idx} position={location.position} icon={redFlagIcon}>
//            {/* <Popup className='max-w-[60vw]'>{location.name} - You are in a safe zone.</Popup> */}
//            <Popup>
//       {location.name} - You are in a Red zone.
//     </Popup>

//           </Marker>
//         ))}
//         {safeLocations.map((location, idx) => (
//               <Marker key={idx} position={location.position} icon={greenFlagIcon}>
//                 <Popup>{location.name} - You are in a safe zone.</Popup>
//               </Marker>
//             ))}

//         {/* Add Search Control */}
//         <SearchControl />
//       </MapContainer>
//     </div>
    
//     </div>
//     <div className="cards flex gap-8">
//     <div className="maincontent flex text-center h-auto w-96 border-2 border-red-800 flex-col">
//       <h1 className='text-xl my-2 font-bold text-orange-700' >Historical data</h1>
//       {/* <img src="https://floodlist.com/wp-content/uploads/2022/10/Landslide-Philippines-Civil-Defense-Northern-Mindanao-Region-10-1024x768.jpg" alt="" /> */}
//       <img src="newlandslide (1).jpg" alt="" />
//       <p>
//       Lorem, ipsum dolor sit amet consectetur adipisicing elit. Natus maiores, molestiae provident inventore maxime quia veritatis pariatur culpa dignissimos nobis nisi laborum quam exercitationem, soluta obcaecati. Officiis repudiandae aperiam veritatis aliquam tenetur officia molestiae iusto ad pariatur deserunt necessitatibus, doloremque minima sequi illo quisquam autem dolore inventore ipsum quis minus, voluptas magni? Pariatur placeat provident, culpa fuga consequuntur quo reprehenderit, doloremque, dolorem vitae qui non distinctio corporis laudantium! Maxime, obcaecati aut dolorum accusantium libero earum lorem 
//       </p>
//     </div>
//     <div className="maincontent flex text-center h-auto w-96 border-2 border-red-800 flex-col">
//       <h1 className='text-xl my-2 font-bold text-orange-700' >Historical data</h1>
//       <img src="https://civilspedia.com/wp-content/uploads/2023/07/image-10.png" alt=""  />
//       <p>
//       Lorem, ipsum dolor sit amet consectetur adipisicing elit. Natus maiores, molestiae provident inventore maxime quia veritatis pariatur culpa dignissimos nobis nisi laborum quam exercitationem, soluta obcaecati. Officiis repudiandae aperiam veritatis aliquam tenetur officia molestiae iusto ad pariatur deserunt necessitatibus, doloremque minima sequi illo quisquam autem dolore inventore ipsum quis minus, voluptas  
//       </p>
//     </div>
//     <div className="maincontent flex text-center h-auto w-96 border-2 border-red-800 flex-col">
//       <h1 className='text-xl my-2 font-bold text-orange-700' >Historical data</h1>
//       <img src="https://www.researchgate.net/publication/349253467/figure/fig1/AS:990463821639681@1613156385438/Map-of-India-with-the-location-of-landslides-triggered-by-rainfall-Red-and-white-dots.png" alt="" />
//       <p>
//       Lorem, ipsum dolor sit amet consectetur adipisicing elit. Natus maiores, molestiae provident inventore maxime quia veritatis pariatur culpa dignissimos nobis nisi laborum quam exercitationem, soluta obcaecati. Officiis repudiandae aperiam veritatis aliquam tenetur officia molestiae iusto ad pariatur deserunt necessitatibus, doloremque minima sequi illo quisquam autem dolore inventore ipsum quis minus, voluptas Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum dolor sit amet consectetur adipisicing elit.
//       </p>
//     </div>
//     </div>
   
//     </>
//   );
// };

// export default Main;


// import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
// import 'leaflet/dist/leaflet.css';
// import { useState, useEffect } from 'react';
// import L from 'leaflet';
// import { GeoSearchControl, OpenStreetMapProvider } from 'leaflet-geosearch';
// import 'leaflet-geosearch/dist/geosearch.css';

// // Fix default marker issue in Leaflet
// delete L.Icon.Default.prototype._getIconUrl;
// L.Icon.Default.mergeOptions({
//   iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
//   iconUrl: 'https://e7.pngegg.com/pngimages/1008/604/png-clipart-red-pennant-flag-red-flag-small-red-flag-miscellaneous-angle.png',
//   shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
// });

// // Create custom red flag icon
// const redFlagIcon = new L.Icon({
//   iconUrl: 'https://e7.pngegg.com/pngimages/1008/604/png-clipart-red-pennant-flag-red-flag-small-red-flag-miscellaneous-angle.png',
//   iconSize: [32, 32],
//   iconAnchor: [16, 32],
//   popupAnchor: [0, -32],
// });

// // Create custom green flag icon
// const greenFlagIcon = new L.Icon({
//   iconUrl: 'https://e7.pngegg.com/pngimages/1008/604/png-clipart-green-flag-2-flag.png', // Example green flag icon URL
//   iconSize: [32, 32],
//   iconAnchor: [16, 32],
//   popupAnchor: [0, -32],
// });

// // Component to handle search control and adding markers based on search results
// const SearchControl = ({ onLocationSelect }) => {
//   const map = useMap();

//   useEffect(() => {
//     const provider = new OpenStreetMapProvider();

//     const searchControl = new GeoSearchControl({
//       provider,
//       style: 'bar',
//       showMarker: true,
//       showPopup: true,
//       marker: {
//         icon: new L.Icon.Default(),
//       },
//       popupFormat: ({ query, result }) => result.label,
//       resultFormat: ({ result }) => result.label,
//       retainZoomLevel: false,
//       animateZoom: true,
//       autoClose: true,
//       searchLabel: 'Enter address',
//       keepResult: true,
//     });

//     map.addControl(searchControl);

//     // Event listener for search results
//     map.on('geosearch/showlocation', (result) => {
//       const { x, y, label } = result.location;
//       onLocationSelect({ position: [y, x], name: label });
//     });

//     return () => {
//       map.removeControl(searchControl);
//     };
//   }, [map, onLocationSelect]);

//   return null;
// };

// // Card component to display the reports
// const ReportCard = ({ title, content }) => (
//   <div className="bg-white p-4 rounded-lg shadow-lg w-1/3 mx-2">
//     <h3 className="text-2xl font-bold mb-4">{title}</h3>
//     <ul className="list-disc pl-5">
//       {content.map((item, index) => (
//         <li key={index}>{item}</li>
//       ))}
//     </ul>
//   </div>
// );

// const Main = () => {
//   const [position, setPosition] = useState([20.5937, 78.9629]); // Starting position is India
//   const [selectedLocation, setSelectedLocation] = useState(null); // State to hold the selected location

//   const handleMapClick = (e) => {
//     setPosition([e.latlng.lat, e.latlng.lng]);
//     setSelectedLocation(null); // Clear the selected location when the map is clicked
//   };

//   const handleLocationSelect = (location) => {
//     setPosition(location.position); // Update the map center to the selected location
//     setSelectedLocation(location);  // Set the selected location for the report cards
//   };

//   // Array of landslide-prone locations (red flags)
//   const landslideLocations = [
//     { position: [28.367, 79.4304], name: 'Bareilly' },
//     { position: [25.6859, 85.2098], name: 'Hajipur' },
//     { position: [26.3656, 86.0717], name: 'Madhubani' },
//     { position: [24.75, 84.3741], name: 'Aurangabad' },
//     { position: [24.8209, 93.9503], name: 'Imphal' },
//   ];

//   // Array of safe locations (green flags)
//   const safeLocations = [
//     { position: [23.0225, 72.5714], name: 'Ahmedabad' },
//     { position: [22.3072, 73.1812], name: 'Vadodara' },
//     { position: [21.1458, 79.0882], name: 'Nagpur' },
//     { position: [23.0338, 72.5850], name: 'Surat' },
//     { position: [21.7669, 78.6540], name: 'Khandwa' },
//     { position: [22.7197, 75.8573], name: 'Indore' },
//     { position: [23.2585, 77.0163], name: 'Gwalior' },
//     { position: [25.4542, 81.8406], name: 'Varanasi' },
//     { position: [24.8025, 78.6569], name: 'Panna' },
//     { position: [26.8600, 80.9410], name: 'Lucknow' },
//   ];

//   return (
//     <>
//       <div className="header bg-violet-300">
//         <h1 className="text-5xl font-bold p-3 rounded-lg text-center text-gray-100">This is the map showing the Landslide-prone areas</h1>
//         <h2 className='text-4xl my-2 text-center text-red-700 py-2 font-bold'>Your Zone is RED ZONE</h2>
//       </div>
      
//       <div className="container flex my-4 justify-center">
//         <div className="h-auto w-4/5">
//           <MapContainer
//             center={position}
//             zoom={5}
//             className="min-h-[77vh] w-3/4"
//             whenCreated={(map) => {
//               map.on('click', handleMapClick);
//             }}
//           >
//             <TileLayer
//               url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//               attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
//             />
//             <Marker position={position}>
//               <Popup>You are here!</Popup>
//             </Marker>

//             {/* Add Red Flag Markers for landslide-prone areas */}
//             {landslideLocations.map((location, idx) => (
//               <Marker key={idx} position={location.position} icon={redFlagIcon}>
//                 <Popup>{location.name} - You are in a landslide-prone area.</Popup>
//               </Marker>
//             ))}

//             {/* Add Green Flag Markers for safe areas */}
//             {safeLocations.map((location, idx) => (
//               <Marker key={idx} position={location.position} icon={greenFlagIcon}>
//                 <Popup>{location.name} - You are in a safe zone.</Popup>
//               </Marker>
//             ))}

//             {/* Add Search Control */}
//             <SearchControl onLocationSelect={handleLocationSelect} />
//           </MapContainer>
//         </div>
//       </div>

//       {/* Display Report Cards when a location is selected */}
//       {selectedLocation && (
//         <div className="flex justify-between my-4">
//           <ReportCard
//             title="Soil Management"
//             content={[
//               "Implement soil conservation techniques.",
//               "Promote afforestation and reforestation.",
//               "Monitor soil erosion risk factors."
//             ]}
//           />
//           <ReportCard
//             title="Overall Report"
//             content={[
//               "Low landslide risk in this region.",
//               "Regular monitoring is recommended.",
//               "Safe zone for construction and habitation."
//             ]}
//           />
//         </div>
//       )}
//     </>
//   );
// };

// export default Main; 
// import React, { useEffect } from "react";
// import { motion, useMotionValue, useTransform, animate } from "framer-motion";

// const Animate = () => {
//   const count = useMotionValue(0);
//   const rounded = useTransform(count, Math.round);

//   useEffect(() => {
//     const animation = animate(count, 10000320, { duration: 3.5 });

//     return () => animation.stop();
//   }, [count]);

//   return <motion.h1>{rounded}</motion.h1>;
// };

// export default Animate;
{/* <div className="container mx-auto flex justify-center flex-row bg-lime-600 p-4">
        <h1 className="text-5xl text-slate-700 font-bold ">Lives Saved till now  :    </h1>
        
        <h1 className='text-5xl text-white font-bold transition'>      
          <Animate/>  
        </h1>
      </div> */}
      {/* <div className="container mx-auto flex justify-center flex-row bg-lime-600 p-4">
      <motion.h1
        className="text-5xl text-slate-700 font-bold"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeInOut" }}
      >
        Lives Saved till now:
      </motion.h1>
      
      <motion.h1
        className="text-5xl text-white font-bold"
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      >
        {rounded}
      </motion.h1> */}
    {/* //</div> */}
// Example in a React component
import React, { useState } from 'react';

const LandslideIndexForm = () => {
  const [soilControl, setSoilControl] = useState(40);
  const [safety, setSafety] = useState(40);
  const [groundVibration, setGroundVibration] = useState(40);
  const [weatherIndex, setWeatherIndex] = useState(40);

  // Function to handle sending SMS on check button click
  const calculateAlpha = (soilControl, safety, groundVibration, weatherIndex) => {
    // Example formula for alpha
    return (soilControl + safety) / (groundVibration + weatherIndex);
  };
  
  const calculateBeta = (soilControl, safety, groundVibration, weatherIndex) => {
    // Example formula for beta
    return (groundVibration * weatherIndex) / (soilControl + safety);
  };
  
  const handleCheck = () => {
    const alpha = calculateAlpha(soilControl, safety, groundVibration, weatherIndex);
    const beta = calculateBeta(soilControl, safety, groundVibration, weatherIndex);

    // Now call your API or SMS service to send the data
    sendSMSToUser(alpha, beta);
  };
  const sendSMSToUser = (alpha, beta) => {
    const message = `Landslide Warning: Alpha = ${alpha}, Beta = ${beta}`;
    fetch('https://your-sms-api.com/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        to: '+916397037850', // Assume you have user's phone number
        message: 'hell0',
      }),
    })
      .then(response => response.json())
      .then(data => {
        console.log('SMS sent successfully:', data);
      })
      .catch(error => {
        console.error('Error sending SMS:', error);
      });
  };
  
  return (
    <form>
      {/* <label>Soil Control Index</label>
      <input type="number" value={soilControl} readOnly />

      <label>Safety Index</label>
      <input type="number" value={safety} readOnly />

      <label>Ground Vibration Index</label>
      <input type="number" value={groundVibration} readOnly />

      <label>Weather Index</label>
      <input type="number" value={weatherIndex} readOnly />

      <button type="button" onClick={handleCheck}>Check</button> */}
    </form>
  );
};

export default LandslideIndexForm;

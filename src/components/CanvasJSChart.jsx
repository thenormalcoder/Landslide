import React, { useEffect, useRef } from 'react';
import CanvasJS from 'canvasjs'; // Make sure to install the CanvasJS package if you haven't already.

const CanvasJSChart = () => {
  const chartContainerRef = useRef(null);
  const chartRef = useRef(null);
  const dps = useRef([]); // Data points

  useEffect(() => {
    // Initialize the chart
    const chart = new CanvasJS.Chart(chartContainerRef.current, {
      title: {
        text: "Dynamic Data"
      },
      data: [{
        type: "line",
        dataPoints: dps.current,
      }]
    });

    let xVal = 0;
    let yVal = 100; 
    const updateInterval = 1000;
    const dataLength = 20; // Number of data points visible at any point

    const updateChart = (count) => {
      count = count || 1;

      for (let j = 0; j < count; j++) {
        yVal = yVal + Math.round(5 + Math.random() * (-5 - 5));
        dps.current.push({ x: xVal, y: yVal });
        xVal++;
      }

      if (dps.current.length > dataLength) {
        dps.current.shift();
      }

      chart.render();
    };

    updateChart(dataLength); // Initial update
    const intervalId = setInterval(() => {
      updateChart();
    }, updateInterval);

    // Cleanup on unmount
    return () => clearInterval(intervalId);
  }, []);

  return (
    <div id="chartContainer" ref={chartContainerRef} style={{ height: '370px', width: '100%' }}></div>
  );
};

export default CanvasJSChart;
// Rudraprayag, Uttarakhand, India
// Tehri Garhwal, Uttarakhand, India
// Thrissur, Kerala, 680001, India
// Rajouri, Rajauri, Rajouri District, Jammu and Kashmir, 185131, India
// Palakkad, Kerala, India
// Poonch, Jammu and Kashmir, India
// Malappuram, Kerala, India
// South District, Namchi, Sikkim, 737139, India
// Imphal West, Manipur, India
// Kozhikode, Kerala, 673001, India
// Mitigation through our system


// . Early Risk Identification: Our system would have monitored real-time rainfall intensity in Wayanad | Now the AI powered sytem correlated this with solil moisture, saturation historical data,past events and will detect that it will exceed the critical point of 0.45 m³/m³,
// Based on these values the soil control index , ground vibration index,weather index and safety index will change , the system will detect that the threshold is crossed and  lanslide can occur in the next 2-3 days
// . Now the collaborate Kerala state government’s disaster management team will automatically send alerts and guidelines for evacuation to the people living in that location through GPS tracking via our platform,
// Wih that a muti-tiered warning system will work that will make this news viral through news channels,public sirens would be activated throughout high-risk areas such  as Meppadi and Vythiri.
// Early Risk Identification: Our system would have monitored real-time rainfall intensity in Wayanad | Now the AI powered sytem correlated this with solil moisture, saturation historical data,past events and will detect that it will exceed the critical point of 0.45 m³/m³,
// Based on these values the soil control index , ground vibration index,weather index and safety index will change , the system will detect that the threshold is crossed and  lanslide can occur in the next 2-3 days
// . Now the collaborate Kerala state government’s disaster management team will automatically send alerts and guidelines for evacuation to the people living in that location through GPS tracking via our platform,
// Wih that a muti-tiered warning system will work that will make this news viral through news channels, social media platforms | public sirens would be activated throughout high-risk areas such  as Meppadi and Vythiri.
// . In order to ensure that each and every person living in that area should be evacuated before landslide the government rapid evacuation team will be continuously working on field in Meppadi , that area will be under prohibited zone for the total duration , ensuring no movement of citizens in risk zone.
// .  Finally, everyone will be evacuated, through system and government collaboration we would have saved those 361 lives that we lost during this natural disaster.
// Early Risk Identification: Our system would have monitored real-time rainfall intensity in Wayanad | Now the AI powered system correlated this with soil moisture, saturation , historical data , past events and will detect that it will exceed the critical point of 0.45 m³/m³.
// Based on these values the Soil control index , Ground vibration index , Weather index and Safety index will change , the system will detect that the threshold is crossed and  landslide can occur in the next 2-3 days.
//  Now the collaborate Kerala state government’s disaster management team will automatically send alerts and guidelines for evacuation to the people living/present in that location through GPS tracking via our platform.
// With that a muti-tiered warning system will work that will make this news viral through news channels, social media platforms | public sirens would be activated throughout high-risk areas such  as Meppadi and Vythiri.
// In order to ensure that each and every person living in that area should be evacuated before landslide the Government rapid evacuation team will be continuously working on field in Meppadi , that area will be under prohibited zone for the total duration , ensuring no movement of citizens in risk zone.
// Finally, everyone will be evacuated, through system and government collaboration we would have saved those 361 lives that we lost during this natural disaster.

import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
const MultiChart = (props) => {
  const chartContainers = [useRef(null), useRef(null), useRef(null), useRef(null)];

  useEffect(() => {
    const charts = [];
    const toolTip = {
      shared: true
    };

    const legend = {
      cursor: "pointer",
      itemclick: function (e) {
        e.dataSeries.visible = typeof (e.dataSeries.visible) === "undefined" || e.dataSeries.visible ? false : true;
        e.chart.render();
      }
    };

    // Data arrays
    const systemDps = [], userDps = [], waitDps = [], buffersDps = [], cacheDps = [], usedDps = [], inboundDps = [], outboundDps = [], writeDps = [], readDps = [];

    // Chart options
    const cpuChartOptions = {
      animationEnabled: true,
      theme: "light2",
      title: { text: `Soil Control Index` },
      toolTip: toolTip,
      axisY: { valueFormatString: "#0.#%" },
      legend: legend,
      data: [{
        type: "splineArea",
        showInLegend: true,
        name: "Moisture",
        yValueFormatString: "#0.#%",
        color: "#64b5f6",
        xValueType: "dateTime",
        xValueFormatString: "DD MMM YY HH:mm",
        legendMarkerType: "square",
        dataPoints: userDps
      }, {
        type: "splineArea",
        showInLegend: true,
        name: "Temperature",
        yValueFormatString: "#0.#%",
        color: "#2196f3",
        xValueType: "dateTime",
        xValueFormatString: "DD MMM YY HH:mm",
        legendMarkerType: "square",
        dataPoints: systemDps
      }, {
        type: "splineArea",
        showInLegend: true,
        name: "Compaction",
        yValueFormatString: "#0.#%",
        color: "#1976d2",
        xValueType: "dateTime",
        xValueFormatString: "DD MMM YY HH:mm",
        legendMarkerType: "square",
        dataPoints: waitDps
      }]
    };

    const memoryChartOptions = {
      animationEnabled: true,
      theme: "light2",
      title: { text: `Weather Index` },
      axisY: { suffix: "%" },
      toolTip: toolTip,
      legend: legend,
      data: [{
        type: "splineArea",
        showInLegend: true,
        name: "Rainfall Intensity",
        color: "#e57373",
        xValueType: "dateTime",
        xValueFormatString: "DD MMM YY HH:mm",
        yValueFormatString: "#.## %",
        legendMarkerType: "square",
        dataPoints: cacheDps
      }, {
        type: "splineArea",
        showInLegend: true,
        name: "Wind Speed",
        color: "#f44336",
        xValueType: "dateTime",
        xValueFormatString: "DD MMM YY HH:mm",
        yValueFormatString: "#.##%",
        legendMarkerType: "square",
        dataPoints: buffersDps
      }, {
        type: "splineArea",
        showInLegend: true,
        name: "Humidity",
        color: "#d32f2f",
        xValueType: "dateTime",
        xValueFormatString: "DD MMM YY HH:mm",
        yValueFormatString: "#.##%",
        legendMarkerType: "square",
        dataPoints: usedDps
      }]
    };

    const networkChartOptions = {
      animationEnabled: true,
      theme: "light2",
      title: { text: `Safety Index`},
      axisY: { suffix: "%" },
      toolTip: toolTip,
      legend: legend,
      data: [{
        type: "splineArea",
        showInLegend: true,
        name: "Stability Factor ",
        color: "#81c784",
        xValueType: "dateTime",
        xValueFormatString: "DD MMM YY HH:mm",
        yValueFormatString: "#.##%",
        legendMarkerType: "square",
        dataPoints: outboundDps
      }, {
        type: "splineArea",
        showInLegend: true,
        name: "Risk of Landslide",
        color: "#388e3c",
        xValueType: "dateTime",
        xValueFormatString: "DD MMM YY HH:mm",
        yValueFormatString: "#.## %",
        legendMarkerType: "square",
        dataPoints: inboundDps
      }]
    };

    const diskChartOptions = {
      animationEnabled: true,
      theme: "light2",
      title: { text: `Ground Vibration Index` },
      axisY: {},
      toolTip: toolTip,
      legend: legend,
      data: [{
        type: "splineArea",
        showInLegend: true,
        name: "Vibration Magnitude",
        color: "#ffb74d",
        xValueType: "dateTime",
        xValueFormatString: "DD MMM YY HH:mm",
        yValueFormatString: "#.## %",
        legendMarkerType: "square",
        dataPoints: writeDps
      }, {
        type: "splineArea",
        showInLegend: true,
        name: "Frequency",
        color: "#f57c00",
        xValueType: "dateTime",
        xValueFormatString: "DD MMM YY HH:mm",
        yValueFormatString: "#.## %",
        legendMarkerType: "square",
        dataPoints: readDps
      }]
    };

    charts.push(new window.CanvasJS.Chart(chartContainers[0].current, cpuChartOptions));
    charts.push(new window.CanvasJS.Chart(chartContainers[1].current, memoryChartOptions));
    charts.push(new window.CanvasJS.Chart(chartContainers[2].current, networkChartOptions));
    charts.push(new window.CanvasJS.Chart(chartContainers[3].current, diskChartOptions));

    // Fetch data
    fetch("https://canvasjs.com/data/gallery/javascript/server-matrics.json")
      .then(response => response.json())
      .then(data => {
        for (let i = 1; i < data.length; i++) {
          systemDps.push({ x: parseInt(data[i].time), y: parseFloat(data[i].system) });
          userDps.push({ x: parseInt(data[i].time), y: parseFloat(data[i].user) });
          waitDps.push({ x: parseInt(data[i].time), y: parseFloat(data[i].wait) });
          buffersDps.push({ x: parseInt(data[i].time), y: parseFloat(data[i].buffers) });
          cacheDps.push({ x: parseInt(data[i].time), y: parseFloat(data[i].cache) });
          usedDps.push({ x: parseInt(data[i].time), y: parseFloat(data[i].used) });
          inboundDps.push({ x: parseInt(data[i].time), y: parseFloat(data[i].inbound) });
          outboundDps.push({ x: parseInt(data[i].time), y: parseFloat(data[i].outbound) });
          writeDps.push({ x: parseInt(data[i].time), y: parseFloat(data[i].write) });
          readDps.push({ x: parseInt(data[i].time), y: parseFloat(data[i].read) });
        }

        charts.forEach((chart) => {
          chart.options.axisX = {
            labelAngle: 0,
            crosshair: {
              enabled: true,
              snapToDataPoint: true,
              valueFormatString: "HH:mm"
            }
          };
          chart.render();
        });
      });

    return () => {
      // Cleanup charts on unmount
      charts.forEach((chart) => chart.destroy());
    };
  }, []);

  return (
    <>
    <div className="row" style={{ display: 'flex', justifyContent: 'space-evenly', marginBottom: '80px', marginTop:'60px'}}>
  <div className="col" ref={chartContainers[0]} style={{ height: '280px', width: '45%',border:'2px solid red', borderRadius:'40px' }}></div>
  <div className="col" ref={chartContainers[1]} style={{ height: '280px', width: '45%',border:'2px solid red', borderRadius:'40px' }}></div>
</div>
<div className="row" style={{ display: 'flex', justifyContent: 'space-evenly', marginBottom: '80px', marginTop:'60px' }}>
  <div className="col" ref={chartContainers[2]} style={{ height: '280px', width: '45%',border:'2px solid red', borderRadius:'40px'}}></div>
  <div className="col" ref={chartContainers[3]} style={{ height: '280px', width: '45%',border:'2px solid red', borderRadius:'40px'}}></div>
</div>

    </>
  );
};

export default MultiChart;

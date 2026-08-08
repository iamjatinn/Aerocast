import React from "react";
import Chart from "chart.js/auto";
import { Line } from "react-chartjs-2";

const options = {
  plugins:{
    title: {
      display: true,
      text: "Temperature And Humidity Graph",
      color: "rgba(255, 255, 255, 0.9)",
    },
    legend:{
      labels: {
        color: "rgba(255, 255, 255, 0.8)",
      }
    },
  },
  scales: {
    x: {
      ticks: {
        color: "#FFF",
      },
      grid: {
        color: "rgba(255, 255, 255, 0.2)",
      },
    },
    y: {
      ticks: {
        color: "#FFF",
      },
      grid: {
        color: "rgba(255, 255, 255, 0.2)",
      },
    },
  },
};

export const Graph = ({ data }) => {
  let labels = [];
  data.forEach((element) => {
    labels.push(element.timeStamp);
  });
  return (
    <div>
      <Line
        data={{
          labels: labels,
          datasets: [
            {
              label: "Weather",
              data: data.map(element => element.temp),
            },
            {
              label: "Humidity",
              data: data.map(element => element.humidity),
            },
          ],
        }}
        options={options}
      />
    </div>
  );
};

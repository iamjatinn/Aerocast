import { days, months } from "./Forecast.constants";
import { useEffect } from "react";
import { useState } from "react";

// ======================= DYNAMIC LOADING OF IMAGES =======================
const ImageLoader = (data) => {
  const [image, setImage] = useState("");
  useEffect(() => {
    async function imageData() {
      const image = await import(`../assets/icons/${data}.png`);
      setImage(image.default);
    }
    imageData();
  });
  return image;
};

// ======================= END OF DYNAMIC LOADING OF IMAGES =======================


// ======================= DATE TO STRING =======================

let dateObj;

function setDateObj(dateString) {
  dateObj = new Date(dateString);
}

function ensureTwoDigitDay() {
  // ${new Date().getDay()}`.length

  // padding the 0 if the length is 1
  if (`${dateObj.getDate()}`.length === 1) {
    return `0${dateObj.getDate()}`;
  }
  return dateObj.getDate();
}

function getMappedMonth() {
  return months[dateObj.getMonth()];
}

function getMappedDay() {
  return days[dateObj.getDay()];
}

/**
 * @param dateString
 * Returns a string mapped with day and month.
 * Example: 04 January, Thursday.
 *
 */
function getFullDateString(dateString) {
  setDateObj(dateString);
  return `${ensureTwoDigitDay()} ${getMappedMonth()}, ${getMappedDay()}`;
}

/**
 * @param date The date string
 * Returns a <code>Object</code> which contains date and month.
 * Example: {date: 04 January, month: Thursday}.
 */
function getDateAndMonth(dateString) {
  let date = getFullDateString(dateString);
  let splittedDate = date.split(",");
  let dateAndMonthObj = {
    date: splittedDate[0],
    month: splittedDate[1],
  };

  return dateAndMonthObj;
}

// ======================= END OF DATE TO STRING =======================


// ======================= DATA FILTERING =======================

/**
 * @param data.list 
 * @returns An array of objects which are filtered according to current local timestamp.
 */

function filterData(list){
  let filteredData = [];
  for (let i = 0; i < list.length; i += 8) {
    let min = 9999;
    let minObj = null;
  
    for (let j = i; j < i + 8 && j < list.length; j++) {
      let timeStampObj = new Date(list[j].dt * 1000).getUTCHours();
      let timeStampToday = new Date().getHours();
      let diff = Math.abs(timeStampToday - timeStampObj);
      if (diff < min) {
        min = diff;
        minObj = list[j];
      }
    }
  
    if (minObj) {
      filteredData.push(minObj);
    }
  }
  return filteredData;
}

/**
 * @params Array of objects 
 * @returns An array of objects, objects contain: timeStamp, temperature, humidity.
 */

function getDataForGraph(list){
  let graphData = []; 
  for(let i = 0; i < 6; i++){
    let temperature = list[i].main.temp
    let humidity = list[i].main.humidity;
    let timeStampObj = list[i].dt_txt.split(" ")
    timeStampObj = timeStampObj[1].split(":").slice(0, 2).join(":");
    
    graphData.push({timeStamp: timeStampObj, temp: temperature, humidity: humidity});
  }
  return graphData;
}

export { ImageLoader, getFullDateString, getDateAndMonth, filterData, getDataForGraph };
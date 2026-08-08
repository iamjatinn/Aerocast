import React from "react";
import Wind from "../assets/icons/wind.png";
import Pressure from "../assets/icons/pressure.png";
import Humidity from "../assets/icons/humidity.png";
import { getFullDateString, ImageLoader } from "./Helpers";

export const PrimaryDataGrid = ({ data, cityName }) => {
  let dateString = getFullDateString(data.dt_txt);
  return (
    <div className="basis-2/5  py-7 p-4 border border-gray-200 text-center rounded-lg shadow bg-primary-100 flex-1">
      <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white text-center">
        {cityName}
      </h5>
      <p className="mb-3 font-normal text-lg text-slate-400 my-3">
        {dateString}
      </p>

      <div className="grid grid-cols-2 gap-2 py-2 place-items-center mt-6">
        <img src={ImageLoader(data.weather[0].icon)} alt="" width={90} height={90} />
        <p className="text-3xl font-normal text-white">
          {Math.floor(data.main.temp)}
          <sup>o</sup>C
        </p>
      </div>

      <div className="grid grid-cols-3 gap-2 pt-8 place-items-center">
        <div className="flex flex-col justify-center items-center ">
          <img src={Wind} alt="" width={40} height={40} />
          <p className="text-lg font-normal text-white mt-2">
            {Math.floor(data.wind.speed)} km/h
          </p>
        </div>

        <div className="flex flex-col justify-center items-center">
          <img src={Pressure} alt="" width={40} height={40} />
          <p className="text-lg font-normal text-white mt-2">
            {data.main.pressure}hPa
          </p>
        </div>

        <div className="flex flex-col justify-center items-center">
          <img src={Humidity} alt="" width={40} height={40} />
          <p className="text-lg font-normal text-white mt-2">
            {data.main.humidity}%
          </p>
        </div>
      </div>
    </div>
  );
};

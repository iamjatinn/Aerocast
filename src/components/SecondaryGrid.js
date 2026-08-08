import React from "react";
import { ImageLoader, getDateAndMonth } from "./Helpers";

export const SecondaryGrid = ({ data }) => {
  return (
    <div className="basis-4/6 p-8 border border-gray-200 text-center rounded-lg shadow bg-primary-100 flex-1">
      <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white text-center">
        Next 4 Days
      </h5>
      <div className="border-b mt-3"></div>
      <div className="grid grid-cols-4 max-sm:flex max-sm:overflow-x-auto max-sm: gap-x-5 max-sm:px-0 max-lg:grid-cols-2 max-sm:gap-y-5 sm:gap-y-5 xl:gap-12 2xl:gap-1 px-16 pt-8 place-items-center">
        {data.map((dataItem, index) => (
          <div className="border rounded-lg p-4" key={index}>
            <p className="text-lg text-xl text-white mt-1 whitespace-nowrap">{getDateAndMonth(dataItem.dt_txt).date}</p>
            <p className="text-lg text-xl text-white mt-1">{getDateAndMonth(dataItem.dt_txt).month}</p>
            <img
              src={ImageLoader(dataItem.weather[0].icon)}
              alt=""
              width={40}
              height={40}
              className="m-2 mx-auto"
            />
            <p className="text-lg text-xl text-white mt-3">
              {Math.round(dataItem.main.temp)}<sup>o</sup>C
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

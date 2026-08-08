import React from "react";
import { PrimaryDataGrid } from "./PrimaryDataGrid";
import { SecondaryGrid } from "./SecondaryGrid";
import { filterData, getDataForGraph } from "./Helpers";
import { Graph } from "./Graph";

export const ForecastGrid = ({ data }) => {
  let filteredData = filterData(data.list);
  let graphData = getDataForGraph(data.list);
  let primaryGridData = filteredData.shift();
  return (
    <div className="container mx-auto pt-10 sm:px-8 md:px-36 xl:px-48 2xl:px-60 max-lg:px-8">
      <div className="flex justify-center gap-4 sm:flex-col max-md:flex-col lg:flex-row xl:flex-row">
        <div className="basis-2/4">
          <PrimaryDataGrid data={primaryGridData} cityName={data.city.name} />
        </div>
        <div className="basis-3/4 border border-gray-200 rounded-lg p-4 py-8 bg-primary-100">
          <Graph data={graphData}/>
        </div>
      </div>
      <div className="my-5">
        <SecondaryGrid data={filteredData} />
      </div>
    </div>
  );
};

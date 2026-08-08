import React from "react";
import { Header } from "./components/Header";
import { SearchForm } from "./components/SearchForm";
import { ForecastGrid } from "./components/ForecastGrid";
import useFetch from "./useFetch";
import { Modal } from "./components/Modal";

const App = () => {
  const { setCity, setIsDataGeoLocation, error, data } = useFetch();
  return (
    <div className="App">
      {error && <Modal error={error} state={true}/>}
      {<Header />}
      {<SearchForm setCity={setCity} setIsDataGeoLocation={setIsDataGeoLocation} />}
      {data && <ForecastGrid data={data} />}
    </div>
  );
};

export default App;
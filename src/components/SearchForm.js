import React from "react";
import "./SearchForm.css";
import { useRef } from "react";

export const SearchForm = ({ setCity, setIsDataGeoLocation }) => {
  const cityInput = useRef();

  function handleCityInput(evt) {
    evt.preventDefault();
    setCity(cityInput.current.value);
    setIsDataGeoLocation(false);
  }

  return (
    <form className="flex items-center justify-center">
      <label htmlFor="simple-search" className="sr-only">
        Search
      </label>
      <div className="relative w-2/5 max-sm:w-3/5">
        <input
          type="text"
          id="simple-search"
          className="bg-primary-100 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full ps-5 p-3 text-white"
          placeholder="Search city"
          ref={cityInput}
          required
        />
      </div>
      <button
        type="submit"
        className="p-3.5 ms-2 text-sm font-medium text-white bg-primary-100 rounded-lg border border-gray-300"
        onClick={handleCityInput}
      >
        <svg
          className="w-4 h-4"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 20 20"
        >
          <path
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
          />
        </svg>
        <span className="sr-only">Search</span>
      </button>
    </form>
  );
};

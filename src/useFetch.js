import { useCallback } from "react";
import { useEffect } from "react";
import { useState } from "react";

const API_KEY = process.env.REACT_APP_API_KEY;
const BASE_URL = process.env.REACT_APP_API_URL;

const units = {
  fahren: "imperial",
  celsius: "metric",
  default: "standard",
};

function getLocation() {
  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        let latitude = position.coords.latitude;
        let longitude = position.coords.longitude;
        let coords = {
          latitude,
          longitude,
        };
        resolve(coords);
      },
      (error) => {
        reject(error);
      }
    );
  });
}

const useFetch = () => {
  const [city, setCity] = useState("Mumbai");
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isDataGeolocation, setIsDataGeoLocation] = useState(false);
  const [url, setUrl] = useState(
    BASE_URL + `?q=${city}&appid=${API_KEY}&units=${units.celsius}`
  );
  useEffect(() => {
    getLocation()
      .then((coords) =>
        setUrl(
          BASE_URL +
            `?lat=${coords.latitude}&lon=${coords.longitude}&appid=${API_KEY}&units=${units.celsius}`
        )
      )
      .catch((error) => console.log(error));
    setIsDataGeoLocation(true);
    return () => {
      setIsDataGeoLocation(false);
    }
  }, [setIsDataGeoLocation]);

  const fetchData = useCallback(
    async function fetchData(abortController) {
      try {
        setError(null);
        setIsLoading(true);
        const signal = abortController.signal;
        const response =
          isDataGeolocation && url
            ? await fetch(url, { signal })
            : await fetch(
                BASE_URL + `?q=${city}&appid=${API_KEY}&units=${units.celsius}`
              );

        if (!response.ok) {
          setError(`${response.status} ${response.statusText}`);
          setIsLoading(false);
          setIsDataGeoLocation(false);
          return;
        }

        const data = await response.json();
        setData(data);
        setIsLoading(false);
      } catch (error) {
        if (error.name !== "AbortError") {
          setError(error);
        }
      }
    },
    [url, city, isDataGeolocation]
  );

  useEffect(() => {
    const abortController = new AbortController();
    fetchData(abortController);
    // cleanup function
    return () => {
      abortController.abort();
    };
  }, [fetchData]);

  return { setCity, setIsDataGeoLocation, isLoading, error, data };
};

export default useFetch;

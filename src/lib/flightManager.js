// src/lib/flightManager.js
import data from '../data.json';

export const getFlights = () => data;

export const getFlightsByCriteria = (origin, destination, date) => {
  return data.filter(
    (flight) =>
      flight.origin === origin &&
      flight.destination === destination &&
      flight.date === date
  );
};

// Add this function if saga expects it
export const findPaths = (origin, destination, departureDate, returnDate) => {
  const onwards = getFlightsByCriteria(origin, destination, departureDate);
  const ret = returnDate ? getFlightsByCriteria(destination, origin, returnDate) : [];
  return { onwards, return: ret };
};

import { createContext, useState } from "react";

export const TripContext = createContext();

export default function TripProvider({ children }) {
  const [selectedPlace, setSelectedPlace] = useState(null);

  return (
    <TripContext.Provider value={{ selectedPlace, setSelectedPlace }}>
      {children}
    </TripContext.Provider>
  );
}

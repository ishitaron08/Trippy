import PlaceAutocomplete from "@/components/custom/PlaceAutocomplete";
import React, { useContext, useEffect, useState } from "react";
import { TripContext } from "@/context/TripContext";
import { Input } from "@/components/ui/input";
import { BudgetOptionList, SelectTravelesList } from "@/constants/options";
import { Button } from "@/components/ui/button";

function CreateTrip() {
  const { selectedPlace, setSelectedPlace } = useContext(TripContext);
  const [formData, setformData] = useState({
    location: "",
    noOfDays: "",
    budget: "",
    travelers: "",
  });

  useEffect(() => {
    if (selectedPlace) {
      setformData((prev) => ({
        ...prev,
        location: selectedPlace.properties.formatted,
      }));
    }
  }, [selectedPlace]);

  const handleInputChange = (name, value) => {
    setformData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="sm:px-10 md:px-28 lg:px-50 xl:px-64 2xl:px-86 px-5 mt-15 ">
      <h2 className="font-bold text-3xl">
        Tell us your travel preferences🏕️🌲
      </h2>
      <p className="mt-3 text-gray-500 text-lg">
        Just provide some basic information, and our trip planner will generate
        a customized itinerary based on your preferences.
      </p>

      <div className="mt-15 flex flex-col gap-6">
        <div>
          <h2 className="text-xl my-3 font-medium">
            What is destination of choice?
          </h2>
          <PlaceAutocomplete
            selectedPlace={selectedPlace}
            setSelectedPlace={setSelectedPlace}
          />
        </div>
        <div>
          <h2 className="text-xl my-3 font-medium">
            How many days are you planning your trip?
          </h2>
          <Input
            placeholder="Ex.3"
            type="number"
            value={formData.noOfDays}
            onChange={(e) => handleInputChange("noOfDays", e.target.value)}
          />
        </div>
      </div>
      <div>
        <h2 className="text-xl my-3 font-medium">Whats your Budget? </h2>
        <div className="grid grid-cols-3 gap-5 mt-5">
          {BudgetOptionList.map((item, index) => (
            <div
              key={index}
              onClick={() => handleInputChange("budget", item.title)}
              className="p-4 border rounded-lg hover:shadow-lg cursor-pointer"
            >
              <h2 className="text-4xl">{item.icon}</h2>
              <h2 className="font-bold text-lg">{item.title}</h2>
              <h2 className="tex-sm text-gray-500">{item.desc}</h2>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h2 className="text-xl my-3 font-medium">
          Who do you plan on traveling with on your next adventure?
        </h2>
        <div className="grid grid-cols-2 gap-5 mt-5">
          {SelectTravelesList.map((item, index) => (
            <div
              key={index}
              onClick={() => handleInputChange("travelers", item.title)}
              className="p-4 border rounded-lg hover:shadow-lg cursor-pointer justify-items-center"
            >
              <h2 className="text-4xl">{item.icon}</h2>
              <h2 className="font-bold text-lg">{item.title}</h2>
              <h2 className="tex-sm text-gray-500">{item.desc}</h2>
            </div>
          ))}
        </div>
      </div>
      <div className="my-10 justify-end flex">
        <Button onClick={() => console.log(formData)}>Generate Trip</Button>
      </div>
    </div>
  );
}

export default CreateTrip;

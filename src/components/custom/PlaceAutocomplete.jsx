import { useEffect, useState } from 'react';

export default function PlaceAutocomplete(){
    const [search ,setsearch] = useState("");
    const [suggestions, setsuggestions] = useState([]);
    const [loading, setloading] = useState(false);
    const [selectedPlace, setselectedPlace] = useState(false);

    const API_KEY = import.meta.env.VITE_GEOAPIFY_KEY; 

    useEffect(() => {
        if(selectedPlace) return;
        if(search.length < 3){
            setsuggestions([]);
            return;
        }

    const fetchSugestions = setTimeout(async () => {
        try {
            setloading(true);

            const response = await fetch(`https://api.geoapify.com/v1/geocode/autocomplete?text=${encodeURIComponent(search)}&limit=5&apiKey=${API_KEY}`
            );
            
            const data = await response.json();
            setsuggestions(data.features || []);
        } catch (error) {
            console.log("Error fetching suggestions:", error);  
        } finally {
            setloading(false);
            }
        }, 500);

        return () => clearTimeout(fetchSugestions);
    },[search ,API_KEY, selectedPlace]);

    const handleSelect = (suggestions) => {
        setsearch(suggestions.properties.formatted);
        setsuggestions([]);
        setselectedPlace(true);
    };
    const handleChange = (e) => {
        setsearch(e.target.value);
        setselectedPlace(false);
    };

    return (
        <div className='w-90 my-10 mx-5 relative '>
            <input
                value = {search}
                onChange = {handleChange}
                placeholder='search location...'
                className='w-full p-3 text-[16px] border-2 border-gray-300 rounded-full'
            />   

            {loading && <p className='mt-5'>Loading...</p>}

            {suggestions.length >0 && (
                <div className='absolute top-12 w-full bg-white  border-2 border-gray-300 z-10  overflow-hidden rounded-3xl' 
            >
                {suggestions.map((s) => (
                    <div
                        key ={s.properties.place_id}
                        onClick={() => handleSelect(s)}
                        className = 'p-3 cursor-pointer border-b-1 border-gray-200'>
                    {s.properties.formatted}
                    </div>
                ))}
            </div>
            )}
        </div>
    );

}
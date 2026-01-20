import { useEffect, useState, useRef, useCallback } from 'react';

export default function PlaceAutocomplete() {
    const [search, setSearch] = useState("");
    const [suggestions, setSuggestions] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selectedPlace, setSelectedPlace] = useState(null);
    const [error, setError] = useState(null);
    const [highlightedIndex, setHighlightedIndex] = useState(-1);

    const API_KEY = import.meta.env.VITE_GEOAPIFY_KEY;
    const debounceTimer = useRef(null);
    const inputRef = useRef(null);
    const suggestionsRef = useRef(null);

    const fetchSuggestions = useCallback(async (query) => {
        if (!API_KEY) {
            setError("API key not configured");
            return;
        }

        try {
            setLoading(true);
            setError(null);
            const response = await fetch(
                `https://api.geoapify.com/v1/geocode/autocomplete?text=${encodeURIComponent(query)}&limit=5&apiKey=${API_KEY}`
            );
            if (!response.ok) throw new Error('Failed to fetch suggestions');
            const data = await response.json();
            setSuggestions(data.features || []);
        } catch (error) {
            console.error("Error fetching suggestions:", error);
            setError("Failed to load suggestions");
            setSuggestions([]); 
        } finally {
            setLoading(false);
        }
    }, [API_KEY]);

    useEffect(() => {
        if (selectedPlace || search.length < 3) {
            setSuggestions([]);
            setHighlightedIndex(-1);
            return;
        }

        if (debounceTimer.current) {
            clearTimeout(debounceTimer.current);
        }

        debounceTimer.current = setTimeout(() => {
            fetchSuggestions(search);
        }, 500);

        return () => {
            if (debounceTimer.current) clearTimeout(debounceTimer.current);
        };
    }, [search, selectedPlace, fetchSuggestions]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (inputRef.current && !inputRef.current.contains(event.target) &&
                suggestionsRef.current && !suggestionsRef.current.contains(event.target)) {
                setSuggestions([]);
                setHighlightedIndex(-1);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSelect = useCallback((suggestion) => {
        setSearch(suggestion.properties.formatted);
        setSuggestions([]);
        setSelectedPlace(suggestion);
        setHighlightedIndex(-1);
    }, []);

    const handleChange = useCallback((e) => {
        setSearch(e.target.value);
        setSelectedPlace(null);
        setError(null);
    }, []);

    const handleKeyDown = useCallback((e) => {
        if (suggestions.length === 0) return;

        switch (e.key) {
            case 'ArrowDown':
                e.preventDefault();
                setHighlightedIndex(prev => 
                    prev < suggestions.length - 1 ? prev + 1 : 0
                );
                break;
            case 'ArrowUp':
                e.preventDefault();
                setHighlightedIndex(prev => 
                    prev > 0 ? prev - 1 : suggestions.length - 1
                );
                break;
            case 'Enter':
                e.preventDefault();
                if (highlightedIndex >= 0) {
                    handleSelect(suggestions[highlightedIndex]);
                }
                break;
            case 'Escape':
                setSuggestions([]);
                setHighlightedIndex(-1);
                break;
        }
    }, [suggestions, highlightedIndex, handleSelect]);

    const clearSearch = useCallback(() => {
        setSearch("");
        setSuggestions([]);
        setSelectedPlace(null);
        setError(null);
        setHighlightedIndex(-1);
        inputRef.current?.focus();
    }, []);

    return (
        <div className='w-80 my-8 relative'>
            <div className='relative'>
                <input
                    ref={inputRef}
                    value={search}
                    onChange={handleChange}
                    onKeyDown={handleKeyDown}
                    placeholder='Search location...'
                    className='w-full p-3 pr-10 text-[16px] border-2 border-gray-300 rounded-full focus:outline-none focus:border-blue-500'
                    aria-label="Search for a location"
                    aria-expanded={suggestions.length > 0}
                    aria-haspopup="listbox"
                    role="combobox"
                    aria-autocomplete="list"
                />
                {search && (
                    <button
                        onClick={clearSearch}
                        className='absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600'
                        aria-label="Clear search"
                    >
                        ×
                    </button>
                )}
            </div>

            {loading && (
                <div className='mt-2 text-gray-600 text-sm' role="status" aria-live="polite">
                    Loading suggestions...
                </div>
            )}

            {error && (
                <div className='mt-2 text-red-600 text-sm' role="alert">
                    {error}
                </div>
            )}

            {suggestions.length > 0 && (
                <div
                    ref={suggestionsRef}
                    className='absolute top-12 w-full bg-white border-2 border-gray-300 z-10 overflow-hidden rounded-3xl shadow-lg'
                    role="listbox"
                    aria-label="Location suggestions"
                >
                    {suggestions.map((s, index) => (
                        <div
                            key={s.properties.place_id}
                            onClick={() => handleSelect(s)}
                            className={`p-3 cursor-pointer border-b border-gray-200 last:border-b-0 ${
                                index === highlightedIndex ? 'bg-blue-50' : 'hover:bg-gray-50'
                            }`}
                            role="option"
                            aria-selected={index === highlightedIndex}
                        >
                            {s.properties.formatted}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
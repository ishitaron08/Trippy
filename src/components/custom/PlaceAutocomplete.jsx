import { useEffect, useState, useRef, useCallback } from "react";
import { Input } from "@/components/ui/input";

export default function PlaceAutocomplete({ selectedPlace, setSelectedPlace }) {
  const [search, setSearch] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);

  const API_KEY = import.meta.env.VITE_GEOAPIFY_KEY;
  const debounceTimer = useRef(null);
  const inputRef = useRef(null);
  const suggestionsRef = useRef(null);

  const fetchSuggestions = useCallback(
    async (query) => {
      if (!API_KEY) {
        setError("API key not configured");
        return;
      }

      try {
        setLoading(true);
        setError(null);

        const response = await fetch(
          `https://api.geoapify.com/v1/geocode/autocomplete?text=${encodeURIComponent(
            query,
          )}&limit=5&apiKey=${API_KEY}`,
        );

        if (!response.ok) throw new Error("Failed to fetch suggestions");

        const data = await response.json();
        setSuggestions(data.features || []);
      } catch (err) {
        setError("Failed to load suggestions");
        setSuggestions([]);
      } finally {
        setLoading(false);
      }
    },
    [API_KEY],
  );

  useEffect(() => {
    if (selectedPlace || search.trim().length < 3) {
      setSuggestions([]);
      setHighlightedIndex(-1);
      return;
    }

    if (debounceTimer.current) clearTimeout(debounceTimer.current);

    debounceTimer.current = setTimeout(() => {
      fetchSuggestions(search);
    }, 500);

    return () => {
      if (debounceTimer.current) clearTimeout(debounceTimer.current);
    };
  }, [search, selectedPlace, fetchSuggestions]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        inputRef.current &&
        !inputRef.current.contains(event.target) &&
        suggestionsRef.current &&
        !suggestionsRef.current.contains(event.target)
      ) {
        setSuggestions([]);
        setHighlightedIndex(-1);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = useCallback(
    (suggestion) => {
      setSearch(suggestion.properties.formatted);
      setSuggestions([]);
      setSelectedPlace(suggestion);
      setHighlightedIndex(-1);
    },
    [setSelectedPlace],
  );

  const handleChange = useCallback(
    (e) => {
      setSearch(e.target.value);
      setSelectedPlace(null);
      setError(null);
    },
    [setSelectedPlace],
  );

  const handleKeyDown = useCallback(
    (e) => {
      if (suggestions.length === 0) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setHighlightedIndex((prev) =>
          prev < suggestions.length - 1 ? prev + 1 : 0,
        );
      }

      if (e.key === "ArrowUp") {
        e.preventDefault();
        setHighlightedIndex((prev) =>
          prev > 0 ? prev - 1 : suggestions.length - 1,
        );
      }

      if (e.key === "Enter") {
        e.preventDefault();
        if (highlightedIndex >= 0) handleSelect(suggestions[highlightedIndex]);
      }

      if (e.key === "Escape") {
        setSuggestions([]);
        setHighlightedIndex(-1);
      }
    },
    [suggestions, highlightedIndex, handleSelect],
  );

  const clearSearch = useCallback(() => {
    setSearch("");
    setSuggestions([]);
    setSelectedPlace(null);
    setError(null);
    setHighlightedIndex(-1);
    inputRef.current?.focus();
  }, [setSelectedPlace]);

  return (
    <div className="w-full max-w-full relative">
      <div className="relative w-full">
        <Input
          ref={inputRef}
          value={search}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder="Search location..."
          className="w-full h-11 text-base pr-10 focus-visible:ring-2 focus-visible:ring-blue-500"
          aria-label="Search for a location"
          aria-expanded={suggestions.length > 0}
          aria-haspopup="listbox"
          role="combobox"
          aria-autocomplete="list"
        />

        {search && (
          <button
            type="button"
            onClick={clearSearch}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800"
            aria-label="Clear search"
          >
            ×
          </button>
        )}
      </div>

      {loading && (
        <div
          className="mt-2 text-gray-500 text-sm"
          role="status"
          aria-live="polite"
        >
          Loading suggestions...
        </div>
      )}

      {error && (
        <div className="mt-2 text-red-600 text-sm" role="alert">
          {error}
        </div>
      )}

      {suggestions.length > 0 && (
        <div
          ref={suggestionsRef}
          className="absolute left-0 right-0 mt-2 w-full bg-white border border-input rounded-md shadow-lg z-50 overflow-hidden"
          role="listbox"
          aria-label="Location suggestions"
        >
          {suggestions.map((s, index) => (
            <div
              key={s.properties.place_id}
              onClick={() => handleSelect(s)}
              className={`px-3 py-2 text-sm sm:text-base cursor-pointer border-b border-gray-200 last:border-b-0 ${
                index === highlightedIndex ? "bg-gray-100" : "hover:bg-gray-50"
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

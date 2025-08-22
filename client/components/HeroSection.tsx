import { MapPin, Search } from "lucide-react";
import { useState, useRef, useEffect } from "react";

// List of 25 major Indian cities and towns
const indianCities = [
  "Delhi", "Mumbai", "Bangalore", "Hyderabad", "Chennai", "Kolkata", 
  "Pune", "Ahmedabad", "Jaipur", "Surat", "Lucknow", "Kanpur", 
  "Nagpur", "Indore", "Thane", "Bhopal", "Visakhapatnam", "Pimpri-Chinchwad",
  "Patna", "Vadodara", "Ghaziabad", "Ludhiana", "Agra", "Nashik", "Faridabad"
];

export default function HeroSection() {
  const [selectedCity, setSelectedCity] = useState("Delhi");
  const [searchInput, setSearchInput] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeSuggestionIndex, setActiveSuggestionIndex] = useState(-1);
  
  const inputRef = useRef<HTMLInputElement>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);

  // Filter cities based on input
  useEffect(() => {
    if (searchInput.trim() === "") {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    const filtered = indianCities.filter(city =>
      city.toLowerCase().includes(searchInput.toLowerCase())
    );
    
    setSuggestions(filtered);
    setShowSuggestions(filtered.length > 0);
    setActiveSuggestionIndex(-1);
  }, [searchInput]);

  // Handle input change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchInput(e.target.value);
  };

  // Handle city selection
  const handleCitySelect = (city: string) => {
    setSelectedCity(city);
    setSearchInput("");
    setShowSuggestions(false);
    setActiveSuggestionIndex(-1);
    inputRef.current?.blur();
  };

  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showSuggestions) return;

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActiveSuggestionIndex(prev => 
          prev < suggestions.length - 1 ? prev + 1 : prev
        );
        break;
      case "ArrowUp":
        e.preventDefault();
        setActiveSuggestionIndex(prev => prev > 0 ? prev - 1 : -1);
        break;
      case "Enter":
        e.preventDefault();
        if (activeSuggestionIndex >= 0) {
          handleCitySelect(suggestions[activeSuggestionIndex]);
        } else if (suggestions.length > 0) {
          handleCitySelect(suggestions[0]);
        }
        break;
      case "Escape":
        setShowSuggestions(false);
        setActiveSuggestionIndex(-1);
        inputRef.current?.blur();
        break;
    }
  };

  // Handle click outside to close suggestions
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        inputRef.current && 
        !inputRef.current.contains(event.target as Node) &&
        suggestionsRef.current &&
        !suggestionsRef.current.contains(event.target as Node)
      ) {
        setShowSuggestions(false);
        setActiveSuggestionIndex(-1);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <section className="relative w-full h-[674px] bg-gradient-to-b from-figma-dark-blue to-figma-light-blue flex flex-col items-center justify-center text-white overflow-hidden">
      {/* City skyline background images */}
      <div className="absolute bottom-0 left-0 w-full">
        <img 
          src="https://api.builder.io/api/v1/image/assets/TEMP/0836b5bc225e7ca45709054a6a279596fc16c80a?width=2606" 
          alt="City skyline" 
          className="w-full h-auto object-cover"
        />
      </div>
      
      <div className="relative z-10 text-center max-w-6xl mx-auto px-4">
        {/* Main heading */}
        <h1 className="font-kanit text-[28px] md:text-[35px] lg:text-[45px] font-bold leading-tight mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
          Find Trusted Coaching and Libraries
        </h1>

        {/* Subtitle */}
        <p className="font-kanit text-[18px] md:text-[24px] lg:text-[30px] font-normal mb-8 max-w-4xl mx-auto px-4">
          Search by location to find top libraries and coaching centers with detailed info and resources.
        </p>
        
        {/* Search bar with suggestions */}
        <div className="relative w-full max-w-[953px] mx-auto mb-12">
          <div className="bg-white rounded-[5px] h-[50px] w-full flex items-center px-4 md:px-6 text-black">
            <MapPin className="w-6 h-6 text-black mr-3 flex-shrink-0" />
            <span className="font-kanit text-lg md:text-xl mr-4 hidden sm:block">
              {selectedCity}
            </span>
            <div className="w-px h-8 bg-black/25 mr-4 hidden sm:block"></div>
            <input
              ref={inputRef}
              type="text"
              value={searchInput}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              placeholder="Enter your area"
              className="flex-1 font-kanit text-lg md:text-xl placeholder-black outline-none"
            />
            <Search className="w-6 h-6 text-black ml-4 cursor-pointer flex-shrink-0" />
          </div>

          {/* Suggestions dropdown */}
          {showSuggestions && (
            <div 
              ref={suggestionsRef}
              className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-[5px] mt-1 max-h-60 overflow-y-auto shadow-lg z-50"
            >
              {suggestions.map((city, index) => (
                <div
                  key={city}
                  className={`px-4 py-3 cursor-pointer font-kanit text-lg text-black hover:bg-gray-100 flex items-center ${
                    index === activeSuggestionIndex ? 'bg-gray-100' : ''
                  }`}
                  onClick={() => handleCitySelect(city)}
                >
                  <MapPin className="w-4 h-4 text-gray-500 mr-3 flex-shrink-0" />
                  {city}
                </div>
              ))}
            </div>
          )}
        </div>
        
        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-7">
          <button className="bg-figma-red text-white font-kanit text-lg md:text-xl px-6 md:px-8 py-3 rounded-[5px] hover:bg-red-700 transition-colors w-full sm:w-auto">
            Search Library
          </button>
          <button className="bg-figma-blue text-white font-kanit text-lg md:text-xl px-5 py-3 rounded-[5px] hover:bg-blue-600 transition-colors w-full sm:w-auto">
            Search Coaching
          </button>
        </div>
      </div>
    </section>
  );
}
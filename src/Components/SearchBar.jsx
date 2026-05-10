import { useState } from "react";

function SearchBar({ setSearchTerm }) {
  const [input, setInput] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setSearchTerm(input);
    setInput("");
  }

  return (
    // flex: input and button side by side
    // gap-2: small space between them
    // max-w-md: limit width on desktop
    // mx-auto: center the form
    // px-4 py-6 md:py-8: mobile-first padding
    <form 
      onSubmit={handleSubmit} 
      className="flex gap-2 max-w-md mx-auto px-4 py-6 md:py-8"
    >
      {/* flex-1: input takes available space
          p-3: padding inside input
          border: light border
          rounded-lg: rounded corners
          focus:outline-none: removes default focus ring
          focus:border-blue-500: blue border on focus */}
      <input 
        type="text" 
        placeholder="Enter city name..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
      />

      {/* px-6: horizontal padding
          bg-blue-600: blue background
          text-white: white text
          rounded-lg: matches input shape
          hover:bg-blue-700: darker on hover
          transition: smooth color change */}
      <button 
        className="px-6 bg-black text-white rounded-lg hover:bg-gray-800 transition">
        Search
      </button>
    </form>
  );
}

export default SearchBar;
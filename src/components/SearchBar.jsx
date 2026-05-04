import { useState } from "react";

const SearchBar = ({ onSearch }) => {
  const [city, setCity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!city.trim()) return;

    onSearch(city);
    // ❌ REMOVE this line temporarily to test typing
    // setCity("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex justify-center gap-3 mt-8"
    >
      <input
        type="text"
        placeholder="Enter city..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="px-4 py-2 w-64 rounded-lg border outline-none focus:ring-2 focus:ring-blue-400 text-black"
      />

      <button
        type="submit"
        className="px-5 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
      >
        Search
      </button>
    </form>
  );
};

export default SearchBar;
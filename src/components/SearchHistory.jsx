import React from 'react';

const SearchHistory = ({ history, onSelectCity }) => {
  if (history.length === 0) {
    return (
      <div className="bg-gray-800 bg-opacity-70 text-white p-6 rounded-[20px] shadow-xl w-full mt-6">
        <h3 className="text-xl font-bold mb-4 text-left">Search History</h3>
        <p className="text-gray-400 text-sm text-left">No cities searched yet.</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-800 bg-opacity-70 text-white p-6 rounded-[20px] shadow-xl w-full mt-6">
      <h3 className="text-xl font-bold mb-4 text-left">Search History</h3>
      <ul className="space-y-3">
        {history.map((city, index) => (
          <li key={index}>
            <button
              onClick={() => onSelectCity(city)}
              className="w-full text-left bg-gray-700 hover:bg-blue-600 p-3 rounded-xl transition-colors font-medium shadow-sm flex items-center justify-between"
            >
              <span className="flex items-center gap-2">
                📍 {city}
              </span>
              <span className="text-xs text-blue-200">Re-search →</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SearchHistory;

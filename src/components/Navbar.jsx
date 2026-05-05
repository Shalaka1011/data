import React from 'react';
import SearchBar from './SearchBar';

const Navbar = ({ activeTab, setActiveTab, onSearch }) => {
  return (
    <nav className="w-full bg-gray-900 bg-opacity-70 backdrop-blur-md px-8 py-4 shadow-lg flex flex-col md:flex-row items-center justify-between gap-4 sticky top-0 z-50">
      <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('home')}>
        <span className="text-3xl">🌦️</span>
        <h1 className="text-2xl font-extrabold tracking-tight text-white">
          Weather<span className="text-blue-400">Portal</span>
        </h1>
      </div>

      <div className="flex-1 w-full max-w-md">
        <SearchBar onSearch={onSearch} />
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 mt-4 md:mt-0">
        {['home', 'weekly', 'cities', 'about', 'pune'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`text-sm font-semibold px-4 py-2 rounded-full transition-all capitalize ${activeTab === tab
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-gray-300 hover:text-white hover:bg-gray-800'
              }`}
          >
            {tab === 'home' ? 'Home' : tab === 'weekly' ? 'Weekly' : tab === 'cities' ? 'Cities' : tab === 'about' ? 'About' : 'Pune Talukas'}
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;

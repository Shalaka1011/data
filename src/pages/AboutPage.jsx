import React from 'react';

const AboutPage = () => {
  return (
    <div className="w-full max-w-3xl mx-auto pb-10 px-4 mt-8">
      <div className="bg-gray-800 bg-opacity-70 text-white p-8 md:p-12 rounded-[30px] shadow-2xl text-left border border-gray-700 backdrop-blur-md">
        
        <h2 className="text-4xl font-extrabold mb-6 text-center">About WeatherPortal</h2>
        
        <p className="text-lg text-gray-300 mb-8 text-center">
          A modern, beautiful, and highly responsive weather application designed to give you accurate forecasts, radar maps, and live weather updates for any city around the globe.
        </p>

        <div className="mb-8">
          <h3 className="text-2xl font-bold mb-4 text-blue-400 border-b border-gray-600 pb-2">Technologies Used</h3>
          <ul className="list-disc list-inside space-y-2 text-gray-300 text-lg">
            <li><span className="font-semibold text-white">React</span> - UI Library</li>
            <li><span className="font-semibold text-white">Vite</span> - Build Tool & Development Server</li>
            <li><span className="font-semibold text-white">Tailwind CSS</span> - Styling & Responsive Design</li>
            <li><span className="font-semibold text-white">OpenWeatherMap API</span> - Real-time Weather Data</li>
            <li><span className="font-semibold text-white">Leaflet & React-Leaflet</span> - Interactive Maps</li>
          </ul>
        </div>

        <div className="mb-8">
          <h3 className="text-2xl font-bold mb-4 text-blue-400 border-b border-gray-600 pb-2">Developer</h3>
          <p className="text-xl font-medium text-white">Developed by <span className="font-bold text-blue-300">Shalaka</span></p>
        </div>

      </div>
    </div>
  );
};

export default AboutPage;

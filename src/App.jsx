import { useState, useEffect } from "react";
import CoordinatesCard from "./components/CoordinatesCard";
import AddressCard from "./components/AddressCard";
import CountryTimeCard from "./components/CountryTimeCard";
import MapPreview from "./components/MapPreview";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedDarkMode = localStorage.getItem("darkMode") === "true";
    setDarkMode(savedDarkMode);
    if (savedDarkMode) {
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    const newDarkMode = !darkMode;
    localStorage.setItem("darkMode", newDarkMode);

    if (newDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${darkMode ? "dark bg-black" : "bg-gray-50"}`}
    >
      {/* Header with Dark Mode Toggle */}
      <header className="dark:bg-gray-950 bg-yellow-50 shadow-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-3 sm:px-4 md:px-6 py-4 sm:py-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-0">
          <div className="flex-1">
            <h1 className="dark:text-gray-100 text-gray-900 text-2xl sm:text-3xl md:text-4xl font-bold">
              Where Am I?
            </h1>
            <p className="dark:text-gray-300 text-gray-600 text-xs sm:text-sm md:text-base mt-1">
              Find out your current location below.
            </p>
          </div>

          <button
            onClick={toggleDarkMode}
            className="dark:bg-yellow-500 dark:hover:bg-yellow-600 dark:text-gray-900 bg-gray-800 hover:bg-gray-900 text-white font-semibold py-2 px-4 sm:px-6 rounded-lg transition-colors duration-200 flex items-center gap-2 text-sm sm:text-base whitespace-nowrap"
          >
            {darkMode ? (
              <>
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l-1.414-1.414a1 1 0 10-1.414 1.414l1.414 1.414a1 1 0 101.414-1.414zM2.05 2.464l1.414 1.414a1 1 0 101.414-1.414L3.464 1.05A1 1 0 102.05 2.464zM17.95 17.536l-1.414-1.414a1 1 0 10-1.414 1.414l1.414 1.414a1 1 0 101.414-1.414zM4.464 16.05l-1.414 1.414a1 1 0 101.414 1.414l1.414-1.414a1 1 0 10-1.414-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="hidden sm:inline">Light</span>
              </>
            ) : (
              <>
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                </svg>
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-3 sm:px-4 md:px-6 py-6 sm:py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
          <AddressCard />
          <CoordinatesCard />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 mt-4 sm:mt-6 md:mt-8">
          <CountryTimeCard />
          <MapPreview />
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t pt-6 text-center text-sm text-gray-500">
        Built with React, Vite & Tailwind CSS • Developed by Jessi Ikong
      </footer>
    </div>
  );
}

import { useState } from "react";

export default function MapPreview() {
  const [coordinates, setCoordinates] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getCoordinatesForMap = () => {
    setLoading(true);
    setError(null);

    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setCoordinates({ latitude, longitude });
        setLoading(false);
      },
      (error) => {
        setError(`Error: ${error.message}`);
        setLoading(false);
      },
    );
  };

  const getMapUrl = () => {
    if (!coordinates) return "";
    const { latitude, longitude } = coordinates;
    return `https://www.openstreetmap.org/export/embed.html?bbox=${longitude - 0.1},${latitude - 0.1},${longitude + 0.1},${latitude + 0.1}&layer=mapnik&marker=${latitude},${longitude}`;
  };

  return (
    <div className="dark:bg-gray-900 bg-white rounded-lg shadow-lg p-4 sm:p-6 w-full">
      <h2 className="dark:text-gray-100 text-gray-800 text-xl sm:text-2xl font-bold mb-4">
        Map Preview
      </h2>

      <button
        onClick={getCoordinatesForMap}
        disabled={loading}
        className="bg-red-500 hover:bg-red-600 disabled:bg-gray-400 text-white font-semibold py-2 px-4 sm:px-6 rounded-lg transition-colors duration-200 mb-4 inline-flex items-center gap-2 text-sm sm:text-base"
      >
        {loading ? (
          <>
            <svg
              className="animate-spin h-4 w-4 sm:h-5 sm:w-5"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
                fill="none"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <span>Loading...</span>
          </>
        ) : (
          "Show My Location on Map"
        )}
      </button>

      {error && (
        <div className="bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-700 text-red-700 dark:text-red-200 px-3 sm:px-4 py-2 rounded-lg mb-4 text-sm sm:text-base">
          {error}
        </div>
      )}

      {coordinates && (
        <div className="space-y-3 sm:space-y-4">
          <div className="rounded-lg overflow-hidden shadow-md h-64 sm:h-96 bg-gray-200 dark:bg-gray-800">
            <iframe
              width="100%"
              height="100%"
              frameBorder="0"
              src={getMapUrl()}
              style={{ border: 0 }}
              allowFullScreen=""
              aria-hidden="false"
              tabIndex="0"
            />
          </div>

          <div className="bg-gray-50 dark:bg-gray-800 p-3 sm:p-4 rounded-lg">
            <p className="dark:text-gray-400 text-gray-600 text-xs sm:text-sm mb-1">
              Coordinates
            </p>
            <p className="dark:text-gray-100 text-gray-800 text-base sm:text-lg font-mono font-semibold break-all">
              {coordinates.latitude.toFixed(6)},{" "}
              {coordinates.longitude.toFixed(6)}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

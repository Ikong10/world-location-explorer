import { useState } from "react";

export default function CoordinatesCard() {
  const [coordinates, setCoordinates] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  const getCoordinates = () => {
    setLoading(true);
    setError(null);
    setCopied(false);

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

  const copyCoordinates = async () => {
    if (!coordinates) return;

    const text = `${coordinates.latitude.toFixed(6)}, ${coordinates.longitude.toFixed(6)}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
        setCoordinates(null);
      }, 2000);
    } catch (err) {
      setError("Failed to copy coordinates");
    }
  };

  return (
    <div className="dark:bg-gray-900 bg-white rounded-lg shadow-lg p-4 sm:p-6 w-full">
      <h2 className="dark:text-gray-100 text-gray-800 text-xl sm:text-2xl font-bold mb-4">
        Get Coordinates
      </h2>

      <button
        onClick={getCoordinates}
        disabled={loading}
        className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white font-semibold py-2 px-4 sm:px-6 rounded-lg transition-colors duration-200 mb-4 inline-flex items-center gap-2 text-sm sm:text-base"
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
            <span>Getting...</span>
          </>
        ) : (
          "Get Coordinates"
        )}
      </button>

      {error && (
        <div className="bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-700 text-red-700 dark:text-red-200 px-3 sm:px-4 py-2 rounded-lg mb-4 text-sm sm:text-base">
          {error}
        </div>
      )}

      {coordinates && (
        <div className="space-y-3 sm:space-y-4">
          <div className="bg-gray-50 dark:bg-gray-800 p-3 sm:p-4 rounded-lg">
            <p className="dark:text-gray-400 text-gray-600 text-xs sm:text-sm mb-1">
              Latitude
            </p>
            <p className="dark:text-gray-100 text-gray-800 text-base sm:text-lg font-mono font-semibold break-all">
              {coordinates.latitude.toFixed(6)}
            </p>
          </div>

          <div className="bg-gray-50 dark:bg-gray-800 p-3 sm:p-4 rounded-lg">
            <p className="dark:text-gray-400 text-gray-600 text-xs sm:text-sm mb-1">
              Longitude
            </p>
            <p className="dark:text-gray-100 text-gray-800 text-base sm:text-lg font-mono font-semibold break-all">
              {coordinates.longitude.toFixed(6)}
            </p>
          </div>

          <button
            onClick={copyCoordinates}
            className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 sm:px-6 rounded-lg transition-colors duration-200 inline-flex items-center gap-2 text-sm sm:text-base"
          >
            {copied ? "✓ Copied!" : "Copy Coordinates"}
          </button>

          {copied && (
            <div className="bg-green-100 dark:bg-green-900 border border-green-400 dark:border-green-700 text-green-700 dark:text-green-200 px-3 sm:px-4 py-2 rounded-lg text-center text-sm sm:text-base">
              Coordinates copied to clipboard!
            </div>
          )}
        </div>
      )}
    </div>
  );
}

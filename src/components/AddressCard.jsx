import { useState } from "react";

export default function AddressCard() {
  const [address, setAddress] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  const getAddress = () => {
    setLoading(true);
    setError(null);
    setCopied(false);

    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`,
          );
          const data = await response.json();
          setAddress(data.address || data.display_name);
          setLoading(false);
        } catch (err) {
          setError("Failed to fetch address");
          setLoading(false);
        }
      },
      (error) => {
        setError(`Error: ${error.message}`);
        setLoading(false);
      },
    );
  };

  const copyAddress = async () => {
    if (!address) return;

    const text =
      typeof address === "string" ? address : JSON.stringify(address);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
        setAddress(null);
      }, 2000);
    } catch (err) {
      setError("Failed to copy address");
    }
  };

  const formatAddress = () => {
    if (typeof address === "string") {
      return address;
    }
    const parts = [];
    if (address.road) parts.push(address.road);
    if (address.city) parts.push(address.city);
    if (address.state) parts.push(address.state);
    if (address.country) parts.push(address.country);
    return parts.join(", ") || "Address not found";
  };

  return (
    <div className="dark:bg-gray-900 bg-white rounded-lg shadow-lg p-4 sm:p-6 w-full">
      <h2 className="dark:text-gray-100 text-gray-800 text-xl sm:text-2xl font-bold mb-4">
        Get Address
      </h2>

      <button
        onClick={getAddress}
        disabled={loading}
        className="bg-purple-500 hover:bg-purple-600 disabled:bg-gray-400 text-white font-semibold py-2 px-4 sm:px-6 rounded-lg transition-colors duration-200 mb-4 inline-flex items-center gap-2 text-sm sm:text-base"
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
          "Get Address"
        )}
      </button>

      {error && (
        <div className="bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-700 text-red-700 dark:text-red-200 px-3 sm:px-4 py-2 rounded-lg mb-4 text-sm sm:text-base">
          {error}
        </div>
      )}

      {address && (
        <div className="space-y-3 sm:space-y-4">
          <div className="bg-gray-50 dark:bg-gray-800 p-3 sm:p-4 rounded-lg">
            <p className="dark:text-gray-400 text-gray-600 text-xs sm:text-sm mb-2">
              Address
            </p>
            <p className="dark:text-gray-100 text-gray-800 text-base sm:text-lg font-semibold leading-relaxed break-words">
              {formatAddress()}
            </p>
          </div>

          <button
            onClick={copyAddress}
            className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 sm:px-6 rounded-lg transition-colors duration-200 inline-flex items-center gap-2 text-sm sm:text-base"
          >
            {copied ? "✓ Copied!" : "Copy Address"}
          </button>

          {copied && (
            <div className="bg-green-100 dark:bg-green-900 border border-green-400 dark:border-green-700 text-green-700 dark:text-green-200 px-3 sm:px-4 py-2 rounded-lg text-center text-sm sm:text-base">
              Address copied to clipboard!
            </div>
          )}
        </div>
      )}
    </div>
  );
}

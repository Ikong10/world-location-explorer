import { useState, useEffect } from "react";
import countries_lib from "country-list";

// Country to timezone mapping
const COUNTRY_TIMEZONE_MAP = {
  Afghanistan: "Asia/Kabul",
  Albania: "Europe/Tirane",
  Algeria: "Africa/Algiers",
  Andorra: "Europe/Andorra",
  Angola: "Africa/Luanda",
  Argentina: "America/Argentina/Buenos_Aires",
  Australia: "Australia/Sydney",
  Austria: "Europe/Vienna",
  Azerbaijan: "Asia/Baku",
  "Bahamas (The)": "America/Nassau",
  Bahrain: "Asia/Bahrain",
  Bangladesh: "Asia/Dhaka",
  Barbados: "America/Barbados",
  Belarus: "Europe/Minsk",
  Belgium: "Europe/Brussels",
  Belize: "America/Belize",
  Benin: "Africa/Porto-Novo",
  Bhutan: "Asia/Thimphu",
  "Bolivia (Plurinational State of)": "America/La_Paz",
  "Bosnia and Herzegovina": "Europe/Sarajevo",
  Botswana: "Africa/Gaborone",
  Brazil: "America/Sao_Paulo",
  "Brunei Darussalam": "Asia/Brunei",
  Bulgaria: "Europe/Sofia",
  "Burkina Faso": "Africa/Ouagadougou",
  Burundi: "Africa/Bujumbura",
  Cambodia: "Asia/Phnom_Penh",
  Cameroon: "Africa/Douala",
  Canada: "America/Toronto",
  "Cabo Verde": "Atlantic/Cape_Verde",
  "Central African Republic (the)": "Africa/Bangui",
  Chad: "Africa/Ndjamena",
  Chile: "America/Santiago",
  China: "Asia/Shanghai",
  Colombia: "America/Bogota",
  "Comoros (the)": "Indian/Comoro",
  "Congo (the)": "Africa/Brazzaville",
  "Costa Rica": "America/Costa_Rica",
  Croatia: "Europe/Zagreb",
  Cuba: "America/Havana",
  Cyprus: "Europe/Nicosia",
  Czechia: "Europe/Prague",
  Denmark: "Europe/Copenhagen",
  Djibouti: "Africa/Djibouti",
  Dominica: "America/Dominica",
  "Dominican Republic (the)": "America/Santo_Domingo",
  Ecuador: "America/Guayaquil",
  Egypt: "Africa/Cairo",
  "El Salvador": "America/El_Salvador",
  "Equatorial Guinea": "Africa/Malabo",
  Eritrea: "Africa/Asmara",
  Estonia: "Europe/Tallinn",
  Ethiopia: "Africa/Addis_Ababa",
  Fiji: "Pacific/Fiji",
  Finland: "Europe/Helsinki",
  France: "Europe/Paris",
  Gabon: "Africa/Libreville",
  "Gambia (the)": "Africa/Banjul",
  Georgia: "Asia/Tbilisi",
  Germany: "Europe/Berlin",
  Ghana: "Africa/Accra",
  Gibraltar: "Europe/Gibraltar",
  Greece: "Europe/Athens",
  Grenada: "America/Grenada",
  Guatemala: "America/Guatemala",
  Guinea: "Africa/Conakry",
  "Guinea-Bissau": "Africa/Bissau",
  Guyana: "America/Guyana",
  Haiti: "America/Port-au-Prince",
  Honduras: "America/Tegucigalpa",
  "Hong Kong": "Asia/Hong_Kong",
  Hungary: "Europe/Budapest",
  Iceland: "Atlantic/Reykjavik",
  India: "Asia/Kolkata",
  Indonesia: "Asia/Jakarta",
  "Iran (Islamic Republic of)": "Asia/Tehran",
  Iraq: "Asia/Baghdad",
  Ireland: "Europe/Dublin",
  Israel: "Asia/Jerusalem",
  Italy: "Europe/Rome",
  Jamaica: "America/Jamaica",
  Japan: "Asia/Tokyo",
  Jordan: "Asia/Amman",
  Kazakhstan: "Asia/Almaty",
  Kenya: "Africa/Nairobi",
  Kuwait: "Asia/Kuwait",
  Kyrgyzstan: "Asia/Bishkek",
  "Lao People's Democratic Republic (the)": "Asia/Vientiane",
  Latvia: "Europe/Riga",
  Lebanon: "Asia/Beirut",
  Lesotho: "Africa/Maseru",
  Liberia: "Africa/Monrovia",
  Libya: "Africa/Tripoli",
  Liechtenstein: "Europe/Zurich",
  Lithuania: "Europe/Vilnius",
  Luxembourg: "Europe/Luxembourg",
  Macao: "Asia/Macau",
  Madagascar: "Indian/Antananarivo",
  Malawi: "Africa/Lilongwe",
  Malaysia: "Asia/Kuala_Lumpur",
  Maldives: "Indian/Maldives",
  Mali: "Africa/Bamako",
  Malta: "Europe/Malta",
  "Marshall Islands (the)": "Pacific/Majuro",
  Mauritania: "Africa/Nouakchott",
  Mauritius: "Indian/Mauritius",
  Mexico: "America/Mexico_City",
  "Micronesia (Federated States of)": "Pacific/Chuuk",
  "Moldova (the Republic of)": "Europe/Chisinau",
  Monaco: "Europe/Monaco",
  Mongolia: "Asia/Ulaanbaatar",
  Montenegro: "Europe/Podgorica",
  Morocco: "Africa/Casablanca",
  Mozambique: "Africa/Maputo",
  Myanmar: "Asia/Yangon",
  Namibia: "Africa/Windhoek",
  Nauru: "Pacific/Nauru",
  Nepal: "Asia/Kathmandu",
  "Netherlands (Kingdom of the)": "Europe/Amsterdam",
  "New Zealand": "Pacific/Auckland",
  Nicaragua: "America/Managua",
  "Niger (the)": "Africa/Niamey",
  Nigeria: "Africa/Lagos",
  "Korea (the Democratic People's Republic of)": "Asia/Pyongyang",
  "North Macedonia": "Europe/Skopje",
  Norway: "Europe/Oslo",
  Oman: "Asia/Muscat",
  Pakistan: "Asia/Karachi",
  Palau: "Pacific/Palau",
  "Palestine, State of": "Asia/Gaza",
  Panama: "America/Panama",
  "Papua New Guinea": "Pacific/Port_Moresby",
  Paraguay: "America/Asuncion",
  Peru: "America/Lima",
  "Philippines (the)": "Asia/Manila",
  Poland: "Europe/Warsaw",
  Portugal: "Europe/Lisbon",
  Qatar: "Asia/Qatar",
  Romania: "Europe/Bucharest",
  "Russian Federation (the)": "Europe/Moscow",
  Rwanda: "Africa/Kigali",
  "Saint Kitts and Nevis": "America/St_Kitts",
  "Saint Lucia": "America/St_Lucia",
  "Saint Vincent and the Grenadines": "America/St_Vincent",
  Samoa: "Pacific/Apia",
  "San Marino": "Europe/Rome",
  "Sao Tome and Principe": "Africa/Sao_Tome",
  "Saudi Arabia": "Asia/Riyadh",
  Senegal: "Africa/Dakar",
  Serbia: "Europe/Belgrade",
  Seychelles: "Indian/Mahe",
  "Sierra Leone": "Africa/Freetown",
  Singapore: "Asia/Singapore",
  Slovakia: "Europe/Bratislava",
  Slovenia: "Europe/Ljubljana",
  "Solomon Islands": "Pacific/Guadalcanal",
  Somalia: "Africa/Mogadishu",
  "South Africa": "Africa/Johannesburg",
  "Korea (the Republic of)": "Asia/Seoul",
  Spain: "Europe/Madrid",
  "Sri Lanka": "Asia/Colombo",
  "Sudan (the)": "Africa/Khartoum",
  Suriname: "America/Paramaribo",
  Sweden: "Europe/Stockholm",
  Switzerland: "Europe/Zurich",
  "Syrian Arab Republic (the)": "Asia/Damascus",
  "Taiwan (Province of China)": "Asia/Taipei",
  Tajikistan: "Asia/Dushanbe",
  "Tanzania, the United Republic of": "Africa/Dar_es_Salaam",
  Thailand: "Asia/Bangkok",
  Togo: "Africa/Lome",
  Tonga: "Pacific/Tongatapu",
  "Trinidad and Tobago": "America/Port_of_Spain",
  Tunisia: "Africa/Tunis",
  Türkiye: "Europe/Istanbul",
  Turkmenistan: "Asia/Ashgabat",
  Tuvalu: "Pacific/Funafuti",
  Uganda: "Africa/Kampala",
  Ukraine: "Europe/Kyiv",
  "United Arab Emirates (the)": "Asia/Dubai",
  "United Kingdom of Great Britain and Northern Ireland (the)": "Europe/London",
  "United States of America (the)": "America/New_York",
  Uruguay: "America/Montevideo",
  Uzbekistan: "Asia/Tashkent",
  Vanuatu: "Pacific/Efate",
  "Holy See (the)": "Europe/Rome",
  "Venezuela (Bolivarian Republic of)": "America/Caracas",
  "Viet Nam": "Asia/Ho_Chi_Minh",
  Yemen: "Asia/Aden",
  Zambia: "Africa/Lusaka",
  Zimbabwe: "Africa/Harare",
};

export default function CountryTimeCard() {
  const [countries, setCountries] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState("");
  const [timeData, setTimeData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const countryArray = countries_lib.getNames();
    setCountries(countryArray);
  }, []);

  const handleCountryChange = (event) => {
    const countryName = event.target.value;
    setSelectedCountry(countryName);
    setError(null);
    setTimeData(null);

    if (!countryName) return;

    setLoading(true);
    try {
      const timezone = COUNTRY_TIMEZONE_MAP[countryName];

      if (!timezone) {
        setError("Timezone not found for this country");
        setLoading(false);
        return;
      }

      // Get current time in the selected timezone using Intl API
      const formatter = new Intl.DateTimeFormat("en-US", {
        timeZone: timezone,
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      });

      const parts = formatter.formatToParts(new Date());
      const timeInfo = {};
      parts.forEach((part) => {
        timeInfo[part.type] = part.value;
      });

      // Get UTC offset
      const timeZoneDate = new Date().toLocaleString("en-US", {
        timeZone: timezone,
      });
      const tzDate = new Date(timeZoneDate);
      const utcDate = new Date();
      const offsetMinutes = (utcDate - tzDate) / 60000;
      const offsetHours = Math.floor(offsetMinutes / 60);
      const offsetMins = Math.abs(offsetMinutes % 60);
      const offsetStr = `UTC${offsetHours >= 0 ? "+" : ""}${offsetHours}:${String(offsetMins).padStart(2, "0")}`;

      setTimeData({
        time: `${timeInfo.hour}:${timeInfo.minute}:${timeInfo.second}`,
        date: `${timeInfo.weekday}, ${timeInfo.month} ${timeInfo.day}, ${timeInfo.year}`,
        timezone: timezone,
        countryName,
        utc_offset: offsetStr,
      });
      setLoading(false);
    } catch (err) {
      setError("Failed to fetch time data");
      setLoading(false);
    }
  };

  return (
    <div className="dark:bg-gray-900 bg-white rounded-lg shadow-lg p-4 sm:p-6 w-full">
      <h2 className="dark:text-gray-100 text-gray-800 text-xl sm:text-2xl font-bold mb-4">
        Country Time Zone
      </h2>

      <select
        value={selectedCountry}
        onChange={handleCountryChange}
        className="w-full dark:bg-gray-800 dark:text-gray-100 dark:border-gray-700 bg-white text-gray-800 border border-gray-300 px-3 sm:px-4 py-2 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm sm:text-base"
      >
        <option value="">Select a country...</option>
        {countries.map((country) => (
          <option key={country} value={country}>
            {country}
          </option>
        ))}
      </select>

      {loading && (
        <div className="flex items-center justify-center py-8">
          <svg
            className="animate-spin h-8 w-8 text-indigo-500"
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
        </div>
      )}

      {error && (
        <div className="bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-700 text-red-700 dark:text-red-200 px-3 sm:px-4 py-2 rounded-lg text-sm sm:text-base">
          {error}
        </div>
      )}

      {timeData && (
        <div className="space-y-3 sm:space-y-4">
          <div className="bg-indigo-50 dark:bg-indigo-950 dark:border dark:border-indigo-900 p-3 sm:p-4 rounded-lg">
            <p className="dark:text-indigo-300 text-indigo-700 text-xs sm:text-sm mb-1">
              Country
            </p>
            <p className="dark:text-gray-100 text-gray-800 text-base sm:text-lg font-semibold">
              {timeData.countryName}
            </p>
          </div>

          <div className="bg-blue-50 dark:bg-blue-950 dark:border dark:border-blue-900 p-3 sm:p-4 rounded-lg">
            <p className="dark:text-blue-300 text-blue-700 text-xs sm:text-sm mb-1">
              Timezone
            </p>
            <p className="dark:text-gray-100 text-gray-800 text-base sm:text-lg font-semibold break-all">
              {timeData.timezone}
            </p>
          </div>

          <div className="bg-green-50 dark:bg-green-900 p-3 sm:p-4 rounded-lg">
            <p className="dark:text-green-300 text-green-700 text-xs sm:text-sm mb-1">
              Current Time
            </p>
            <p className="dark:text-gray-100 text-gray-800 text-xl sm:text-2xl font-mono font-bold">
              {timeData.time}
            </p>
          </div>

          <div className="bg-orange-50 dark:bg-orange-950 dark:border dark:border-orange-900 p-3 sm:p-4 rounded-lg">
            <p className="dark:text-orange-300 text-orange-700 text-xs sm:text-sm mb-1">
              Current Date
            </p>
            <p className="dark:text-gray-100 text-gray-800 text-base sm:text-lg font-semibold">
              {timeData.date}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

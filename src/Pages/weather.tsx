
import { useState, useEffect } from "react";

interface City {
  name: string;
  lat: number;
  lon: number;
}

interface WeatherData extends City {
  temperature_2m: number;
  relative_humidity_2m: number;
  wind_speed_10m: number;
}

interface WeatherResponse {
  current: {
    temperature_2m: number;
    relative_humidity_2m: number;
    wind_speed_10m: number;
  };
}

const cities: City[] = [
  { name: "Cairo", lat: 30.0444, lon: 31.2357 },
  { name: "Alexandria", lat: 31.2001, lon: 29.9187 },
  { name: "Giza", lat: 30.0131, lon: 31.2089 },
  { name: "Shubra El Kheima", lat: 30.1286, lon: 31.2422 },
  { name: "Tanta", lat: 30.7865, lon: 31.0004 },
  { name: "Mansoura", lat: 31.0409, lon: 31.3785 },
  { name: "Zagazig", lat: 30.5877, lon: 31.502 },
  { name: "Ismailia", lat: 30.5965, lon: 32.2715 },
  { name: "Suez", lat: 29.9668, lon: 32.5498 },
  { name: "Port Said", lat: 31.2653, lon: 32.3019 },
  { name: "Damietta", lat: 31.4175, lon: 31.8144 },
  { name: "Fayoum", lat: 29.3084, lon: 30.8428 },
  { name: "Beni Suef", lat: 29.0661, lon: 31.0994 },
  { name: "Minya", lat: 28.1099, lon: 30.7503 },
  { name: "Asyut", lat: 27.1809, lon: 31.1837 },
  { name: "Sohag", lat: 26.5591, lon: 31.6957 },
  { name: "Qena", lat: 26.1551, lon: 32.716 },
  { name: "Luxor", lat: 25.6872, lon: 32.6396 },
  { name: "Aswan", lat: 24.0889, lon: 32.8998 },
  { name: "Hurghada", lat: 27.2579, lon: 33.8116 },
  { name: "Sharm El Sheikh", lat: 27.9158, lon: 34.3299 },
  { name: "Marsa Matruh", lat: 31.3543, lon: 27.2373 },
];

export default function Weather() {
  const [weatherData, setWeatherData] = useState<WeatherData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const getWeather = async (): Promise<void> => {
      try {
        const results = await Promise.all(
          cities.map(async (city): Promise<WeatherData> => {
            const response = await fetch(
              `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`
            );

            if (!response.ok) {
              throw new Error("Failed to fetch weather");
            }

            const data: WeatherResponse = await response.json();

            return {
              ...city,
              ...data.current,
            };
          })
        );

        setWeatherData(results);
      } catch (err: unknown) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("Something went wrong");
        }
      } finally {
        setLoading(false);
      }
    };

    getWeather();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <p className="text-lg font-semibold text-blue-600">
          Loading Weather...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 text-center text-red-500">
        {error}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Egypt Weather
          </h1>

          <p className="mt-2 text-gray-500">
            Current weather across Egyptian cities
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {weatherData.map((city) => (
            <div
              key={city.name}
              className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-lg font-bold text-gray-800">
                  {city.name}
                </h2>

                <span className="text-3xl">🌤️</span>
              </div>

              <div className="mb-5">
                <p className="text-sm text-gray-500">
                  Temperature
                </p>

                <p className="text-4xl font-bold text-blue-600">
                  {city.temperature_2m}°C
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 border-t border-gray-100 pt-4">
                <div>
                  <p className="text-sm text-gray-500">
                    Humidity
                  </p>

                  <p className="mt-1 font-semibold text-gray-800">
                    💧 {city.relative_humidity_2m}%
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">
                    Wind Speed
                  </p>

                  <p className="mt-1 font-semibold text-gray-800">
                    💨 {city.wind_speed_10m} km/h
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

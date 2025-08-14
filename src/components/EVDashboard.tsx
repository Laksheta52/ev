import { useEffect, useState } from "react";
import Spline from "@splinetool/react-spline";
import { FaBatteryFull, FaBolt, FaThermometerHalf, FaTachometerAlt, FaCompass, FaMountain, FaCloudSun, FaRoute, FaClock, FaLeaf } from "react-icons/fa";
import { IoSpeedometer } from "react-icons/io5";
import { MetricCard } from "./MetricCard";
import { LocationCard } from "./LocationCard";
import { getLatestData } from "../lib/api";

export const EVDashboard = () => {
  const [data, setData] = useState<any>(null);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const latest = await getLatestData();
        if (latest) {
          setData(latest);
          setLastUpdate(new Date());
          setIsConnected(true);
        } else {
          setError("No data received from backend");
          setIsConnected(false);
        }
      } catch (err) {
        console.error("Error fetching data:", err);
        setError("Failed to connect to backend");
        setIsConnected(false);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData(); // initial fetch
    const interval = setInterval(fetchData, 3000); // update every 3 seconds
    return () => clearInterval(interval);
  }, []);

  // Show loader while initially loading
  if (isLoading && !data) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-400 mx-auto mb-6"></div>
          <h2 className="text-2xl font-bold mb-2">Connecting to EV Telemetry...</h2>
          <p className="text-gray-400 mb-4">Establishing connection to backend server</p>
          <div className="flex items-center justify-center space-x-2">
            <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse"></div>
            <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse delay-100"></div>
            <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse delay-200"></div>
          </div>
        </div>
      </div>
    );
  }

  // Show error state if connection failed
  if (error && !data) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="text-red-400 text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold mb-4 text-red-400">Connection Failed</h2>
          <p className="text-gray-400 mb-6">{error}</p>
          <div className="bg-gray-800 rounded-lg p-4 text-left">
            <h3 className="font-semibold mb-2 text-green-400">Troubleshooting:</h3>
            <ul className="text-sm text-gray-300 space-y-1">
              <li>• Make sure backend is running on port 5000</li>
              <li>• Check if Python app.py is executed</li>
              <li>• Verify no firewall blocking the connection</li>
            </ul>
          </div>
          <button 
            onClick={() => window.location.reload()} 
            className="mt-6 bg-green-600 hover:bg-green-700 px-6 py-2 rounded-lg transition-colors"
          >
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  // Prevent rendering until data is available
  if (!data) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-400 mx-auto mb-4"></div>
          <p className="text-lg">Waiting for data...</p>
        </div>
      </div>
    );
  }

  // Safe default values
  const {
    soc_percent = 0,
    soh_percent = 0,
    battery_voltage = 0,
    battery_current = 0,
    battery_temp = 0,
    vehicle_speed = 0,
    latitude = 0,
    longitude = 0,
    altitude = 0,
    acceleration_x = 0,
    ambient_temp = 0,
    is_charging = false,
    battery_capacity = 0,
    range_estimate = 0,
    charging_power = 0,
    efficiency = 0,
    trip_distance = 0,
    trip_time = 0
  } = data;

  return (
    <div className="relative min-h-screen overflow-hidden bg-gray-900 text-white">
      {/* 3D Background*/}
      <div className="absolute inset-0 -z-10">
        <Spline scene="https://prod.spline.design/F2kq2AwyCyJUhy7X/scene.splinecode" />
      </div> 

      <div className="relative z-10 p-6">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header with Connection Status */}
          <div className="text-center space-y-2">
            <div className="flex items-center justify-center space-x-3 mb-2">
              <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-400' : 'bg-red-400'}`}></div>
              <span className={`text-sm ${isConnected ? 'text-green-400' : 'text-red-400'}`}>
                {isConnected ? 'Connected' : 'Disconnected'}
              </span>
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
              EV Telemetry Dashboard
            </h1>
            <p className="text-gray-300">Real-time vehicle monitoring and analytics</p>
            <p className="text-xs text-gray-500">Last updated: {lastUpdate.toLocaleTimeString()}</p>
            {data.ml_model_used && (
              <div className="flex items-center justify-center space-x-2 mt-2">
                <span className="text-xs text-green-400">🤖 ML Model Active</span>
                <span className="text-xs text-blue-400">Confidence: {(data.prediction_confidence * 100).toFixed(0)}%</span>
              </div>
            )}
          </div>

          {/* Battery Metrics */}
          <section className="space-y-4">
            <div className="flex items-center space-x-3">
              <FaBatteryFull className="text-green-400 text-2xl" />
              <h2 className="text-2xl font-semibold">Battery Metrics</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <MetricCard
                title="State of Charge"
                value={`${soc_percent.toFixed(1)}%`}
                icon={<FaBatteryFull />}
                status={soc_percent > 20 ? 'normal' : 'warning'}
              />
              <MetricCard
                title="State of Health"
                value={`${soh_percent.toFixed(1)}%`}
                icon={<FaLeaf />}
                status={soh_percent > 80 ? 'normal' : 'warning'}
              />
              <MetricCard
                title="Battery Voltage"
                value={`${battery_voltage.toFixed(1)}V`}
                icon={<FaBolt />}
                status={battery_voltage > 350 ? 'normal' : battery_voltage > 300 ? 'normal' : 'warning'}
              />
              <MetricCard
                title="Battery Current"
                value={`${battery_current.toFixed(1)}A`}
                icon={<FaBolt />}
                status={Math.abs(battery_current) < 50 ? 'normal' : 'warning'}
              />
            </div>
          </section>

          {/* Performance Metrics */}
          <section className="space-y-4">
            <div className="flex items-center space-x-3">
              <FaTachometerAlt className="text-blue-400 text-2xl" />
              <h2 className="text-2xl font-semibold">Performance Metrics</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <MetricCard
                title="Vehicle Speed"
                value={`${vehicle_speed.toFixed(1)} km/h`}
                icon={<IoSpeedometer />}
                status={vehicle_speed < 80 ? 'normal' : vehicle_speed < 120 ? 'normal' : 'warning'}
              />
              <MetricCard
                title="Battery Temperature"
                value={`${battery_temp.toFixed(1)}°C`}
                icon={<FaThermometerHalf />}
                status={battery_temp < 40 ? 'normal' : battery_temp < 50 ? 'normal' : 'warning'}
              />
              <MetricCard
                title="Acceleration"
                value={`${acceleration_x.toFixed(2)} m/s²`}
                icon={<FaRoute />}
                status={Math.abs(acceleration_x) < 2 ? 'normal' : 'normal'}
              />
              <MetricCard
                title="Ambient Temperature"
                value={`${ambient_temp.toFixed(1)}°C`}
                icon={<FaCloudSun />}
                status={ambient_temp > 15 && ambient_temp < 35 ? 'normal' : 'normal'}
              />
            </div>
          </section>

          {/* Enhanced Metrics */}
          <section className="space-y-4">
            <div className="flex items-center space-x-3">
              <FaBolt className="text-yellow-400 text-2xl" />
              <h2 className="text-2xl font-semibold">Enhanced Metrics</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <MetricCard
                title="Battery Capacity"
                value={`${battery_capacity.toFixed(1)} kWh`}
                icon={<FaBatteryFull />}
                status="normal"
              />
              <MetricCard
                title="Range Estimate"
                value={`${range_estimate.toFixed(0)} km`}
                icon={<FaRoute />}
                status={range_estimate > 200 ? 'normal' : range_estimate > 100 ? 'normal' : 'warning'}
              />
              <MetricCard
                title="Trip Distance"
                value={`${trip_distance.toFixed(1)} km`}
                icon={<FaRoute />}
                status="normal"
              />
              <MetricCard
                title="Trip Time"
                value={`${trip_time.toFixed(0)} min`}
                icon={<FaClock />}
                status="normal"
              />
            </div>
          </section>

          {/* Efficiency & Charging */}
          <section className="space-y-4">
            <div className="flex items-center space-x-3">
              <FaLeaf className="text-green-400 text-2xl" />
              <h2 className="text-2xl font-semibold">Efficiency & Charging</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <MetricCard
                title="Efficiency"
                value={`${efficiency.toFixed(1)} kWh/100km`}
                icon={<FaLeaf />}
                status={efficiency < 20 ? 'normal' : efficiency < 25 ? 'normal' : 'warning'}
              />
              <MetricCard
                title="Charging Power"
                value={`${charging_power.toFixed(1)} kW`}
                icon={<FaBolt />}
                status={charging_power > 0 ? 'normal' : 'normal'}
              />
              <MetricCard
                title="Charging Status"
                value={is_charging ? "Charging" : "Not Charging"}
                icon={<FaBolt />}
                status={is_charging ? 'normal' : 'normal'}
              />
              <MetricCard
                title="Altitude"
                value={`${altitude.toFixed(0)} m`}
                icon={<FaMountain />}
                status="normal"
              />
            </div>
          </section>

          {/* Location Information */}
          <section className="space-y-4">
            <div className="flex items-center space-x-3">
              <FaCompass className="text-purple-400 text-2xl" />
              <h2 className="text-2xl font-semibold">Location Information</h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <LocationCard
                latitude={latitude}
                longitude={longitude}
              />
              <div className="bg-gray-800 rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-4 text-green-400">Real-time Updates</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Update Frequency:</span>
                    <span className="text-white">Every 3 seconds</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Connection:</span>
                    <span className={`${isConnected ? 'text-green-400' : 'text-red-400'}`}>
                      {isConnected ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Last Update:</span>
                    <span className="text-white">{lastUpdate.toLocaleTimeString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="text-center text-gray-500 text-sm py-8">
            <p>EV Telemetry Dashboard • Real-time monitoring powered by ML</p>
            <p className="mt-2">
              {isConnected ? (
                <span className="text-green-400">✓ Backend Connected</span>
              ) : (
                <span className="text-red-400">✗ Backend Disconnected</span>
              )}
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
};

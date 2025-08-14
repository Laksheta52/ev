import React, { useState } from 'react';
import { FaMapMarkerAlt, FaRoute, FaBolt, FaCalculator } from 'react-icons/fa';

const RoutePlanner: React.FC = () => {
  const [startLocation, setStartLocation] = useState<string>('');
  const [endLocation, setEndLocation] = useState<string>('');
  const [isCalculating, setIsCalculating] = useState<boolean>(false);
  const [selectedJourney, setSelectedJourney] = useState<number>(0);

  // Sample journeys data - Chennai and surrounding areas
  const sampleJourneys = [
    {
      name: "Chennai to Mahabalipuram",
      start: "Chennai Central",
      end: "Mahabalipuram",
      normal_route: {
        distance: 58,
        duration: 75,
        waypoints: [
          [13.0827, 80.2707], // Chennai Central
          [12.6196, 80.1948]  // Mahabalipuram
        ]
      },
      optimized_route: {
        distance: 62,
        duration: 80,
        waypoints: [
          [13.0827, 80.2707], // Chennai Central
          [12.8500, 80.1500], // Charging stop 1
          [12.6196, 80.1948]  // Mahabalipuram
        ],
        charging_stops: [
          { name: 'Tata Power Charging', power: '50 kW', available: true, connector: 'CCS' }
        ]
      }
    },
    {
      name: "Chennai to Vellore",
      start: "Chennai Airport",
      end: "Vellore",
      normal_route: {
        distance: 135,
        duration: 150,
        waypoints: [
          [12.9716, 80.1696], // Chennai Airport
          [12.9165, 79.1325]  // Vellore
        ]
      },
      optimized_route: {
        distance: 142,
        duration: 160,
        waypoints: [
          [12.9716, 80.1696], // Chennai Airport
          [12.7000, 79.8000], // Charging stop 1
          [12.9165, 79.1325]  // Vellore
        ],
        charging_stops: [
          { name: 'Ather Grid', power: '25 kW', available: true, connector: 'Type 2' },
          { name: 'EESL Station', power: '30 kW', available: true, connector: 'CCS' }
        ]
      }
    },
    {
      name: "Chennai to Pondicherry",
      start: "Chennai Marina",
      end: "Pondicherry",
      normal_route: {
        distance: 162,
        duration: 180,
        waypoints: [
          [13.0827, 80.2707], // Chennai Marina
          [11.9416, 79.8083]  // Pondicherry
        ]
      },
      optimized_route: {
        distance: 170,
        duration: 190,
        waypoints: [
          [13.0827, 80.2707], // Chennai Marina
          [12.5000, 80.0000], // Charging stop 1
          [11.9416, 79.8083]  // Pondicherry
        ],
        charging_stops: [
          { name: 'Tata Power Charging', power: '50 kW', available: true, connector: 'CCS' },
          { name: 'EESL Station', power: '30 kW', available: true, connector: 'CCS' }
        ]
      }
    },
    {
      name: "Chennai to Kanchipuram",
      start: "Chennai Central",
      end: "Kanchipuram",
      normal_route: {
        distance: 72,
        duration: 90,
        waypoints: [
          [13.0827, 80.2707], // Chennai Central
          [12.8397, 79.7006]  // Kanchipuram
        ]
      },
      optimized_route: {
        distance: 78,
        duration: 95,
        waypoints: [
          [13.0827, 80.2707], // Chennai Central
          [12.9500, 79.9000], // Charging stop 1
          [12.8397, 79.7006]  // Kanchipuram
        ],
        charging_stops: [
          { name: 'Tata Power Charging', power: '50 kW', available: true, connector: 'CCS' }
        ]
      }
    }
  ];

  const calculateRoute = () => {
    if (!startLocation || !endLocation) return;
    
    setIsCalculating(true);
    // Simulate route calculation
    setTimeout(() => {
      setIsCalculating(false);
    }, 2000);
  };

  const loadJourney = (index: number) => {
    setSelectedJourney(index);
    setStartLocation(sampleJourneys[index].start);
    setEndLocation(sampleJourneys[index].end);
  };

  const currentJourney = sampleJourneys[selectedJourney];

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-green-600 mb-2">
          <FaRoute className="inline mr-2" />
          EV Route Planner
        </h1>
        <p className="text-gray-600">Plan your electric vehicle journey with ML-optimized routes</p>
      </div>

      {/* Sample Journeys */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">
          <FaMapMarkerAlt className="inline mr-2 text-green-500" />
          Sample Journeys Around Chennai
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {sampleJourneys.map((journey, index) => (
            <button
              key={index}
              onClick={() => loadJourney(index)}
              className={`p-4 rounded-lg border-2 transition-all ${
                selectedJourney === index
                  ? 'border-green-500 bg-green-50 text-green-700'
                  : 'border-gray-200 hover:border-green-300 hover:bg-gray-50'
              }`}
            >
              <h3 className="font-semibold text-sm">{journey.name}</h3>
              <p className="text-xs text-gray-600 mt-1">
                {journey.start} → {journey.end}
              </p>
              <div className="mt-2 text-xs">
                <span className="text-blue-600">{journey.normal_route.distance} km</span>
                <span className="mx-2">•</span>
                <span className="text-orange-600">{journey.normal_route.duration} min</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Route Input */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">
          <FaCalculator className="inline mr-2 text-blue-500" />
          Plan Custom Route
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Start Location
            </label>
            <input
              type="text"
              value={startLocation}
              onChange={(e) => setStartLocation(e.target.value)}
              placeholder="Enter start location"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              End Location
            </label>
            <input
              type="text"
              value={endLocation}
              onChange={(e) => setEndLocation(e.target.value)}
              placeholder="Enter end location"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          <div className="flex items-end">
            <button
              onClick={calculateRoute}
              disabled={!startLocation || !endLocation || isCalculating}
              className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              {isCalculating ? 'Calculating...' : 'Calculate Route'}
            </button>
          </div>
        </div>
      </div>

      {/* Route Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Normal Route */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4 text-blue-600">
            <FaRoute className="inline mr-2" />
            Normal Route
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Distance:</span>
              <span className="font-semibold">{currentJourney.normal_route.distance} km</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Duration:</span>
              <span className="font-semibold">{currentJourney.normal_route.duration} min</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Waypoints:</span>
              <span className="font-semibold">{currentJourney.normal_route.waypoints.length}</span>
            </div>
          </div>
          <div className="mt-4 p-3 bg-gray-50 rounded-md">
            <p className="text-sm text-gray-600">
              <strong>Route:</strong> {currentJourney.start} → {currentJourney.end}
            </p>
          </div>
        </div>

        {/* ML Optimized Route */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4 text-green-600">
            <FaBolt className="inline mr-2" />
            ML Optimized Route
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Distance:</span>
              <span className="font-semibold">{currentJourney.optimized_route.distance} km</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Duration:</span>
              <span className="font-semibold">{currentJourney.optimized_route.duration} min</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Charging Stops:</span>
              <span className="font-semibold">{currentJourney.optimized_route.charging_stops.length}</span>
            </div>
          </div>
          <div className="mt-4 p-3 bg-green-50 rounded-md">
            <p className="text-sm text-gray-600">
              <strong>Route:</strong> {currentJourney.start} → 
              {currentJourney.optimized_route.charging_stops.length > 0 && ' (with charging stops)'} → {currentJourney.end}
            </p>
          </div>
        </div>
      </div>

      {/* Charging Stations */}
      {currentJourney.optimized_route.charging_stops.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-semibold mb-4 text-orange-600">
            <FaBolt className="inline mr-2" />
            Charging Stations
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {currentJourney.optimized_route.charging_stops.map((station, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <h4 className="font-semibold text-gray-800">{station.name}</h4>
                <div className="mt-2 space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Power:</span>
                    <span className="font-medium text-green-600">{station.power}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Connector:</span>
                    <span className="font-medium text-blue-600">{station.connector}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status:</span>
                    <span className={`font-medium ${station.available ? 'text-green-600' : 'text-red-600'}`}>
                      {station.available ? 'Available' : 'Occupied'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Map Placeholder */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-semibold mb-4 text-gray-800">
          <FaMapMarkerAlt className="inline mr-2 text-purple-500" />
          Route Maps
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
            <div className="text-gray-400 text-6xl mb-4">🗺️</div>
            <h4 className="text-lg font-semibold text-gray-600 mb-2">Normal Route Map</h4>
            <p className="text-sm text-gray-500">
              {currentJourney.start} → {currentJourney.end}
            </p>
            <p className="text-sm text-gray-500 mt-1">
              {currentJourney.normal_route.distance} km • {currentJourney.normal_route.duration} min
            </p>
          </div>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
            <div className="text-green-400 text-6xl mb-4">⚡</div>
            <h4 className="text-lg font-semibold text-gray-600 mb-2">ML Optimized Route Map</h4>
            <p className="text-sm text-gray-500">
              {currentJourney.start} → Charging Stops → {currentJourney.end}
            </p>
            <p className="text-sm text-gray-500 mt-1">
              {currentJourney.optimized_route.distance} km • {currentJourney.optimized_route.duration} min
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoutePlanner;

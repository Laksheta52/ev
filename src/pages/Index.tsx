import { useState } from "react";
import { EVDashboard } from "@/components/EVDashboard";
import RoutePlanner from "@/components/RoutePlanner";
import { FaTachometerAlt, FaRoute } from "react-icons/fa";

const Index = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'route'>('dashboard');

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Navigation Tabs */}
      <div className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex space-x-8">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'dashboard'
                  ? 'border-green-400 text-green-400'
                  : 'border-transparent text-gray-400 hover:text-gray-300'
              }`}
            >
              <FaTachometerAlt className="inline mr-2" />
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab('route')}
              className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'route'
                  ? 'border-green-400 text-green-400'
                  : 'border-transparent text-gray-400 hover:text-gray-300'
              }`}
            >
              <FaRoute className="inline mr-2" />
              Route Planner
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      {activeTab === 'dashboard' ? <EVDashboard /> : <RoutePlanner />}
    </div>
  );
};

export default Index;

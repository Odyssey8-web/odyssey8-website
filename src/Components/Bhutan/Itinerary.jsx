import React, { useState } from 'react';
import {
  ChevronDown, ChevronUp, Calendar, MapPin, Clock, Check,
  XCircle, AlertTriangle, Info
} from 'lucide-react';
import itineraryData from './itineraryData.js';

const Itinerary = () => {
  const [activeTab, setActiveTab] = useState('itinerary');
  const [expandedDay, setExpandedDay] = useState(null);

const tripTypeKeys = Object.keys(itineraryData.tripTypes);
const [selectedTripType, setSelectedTripType] = useState(tripTypeKeys[0]);
const currentData = itineraryData.tripTypes[selectedTripType];


  const tabs = [
    { id: 'itinerary', label: 'Daily Itinerary', icon: Calendar },
    { id: 'inclusions', label: 'Inclusions', icon: Check },
    { id: 'exclusions', label: 'Exclusions', icon: XCircle },
    { id: 'force-majeure', label: 'Force Majeure', icon: AlertTriangle },
    { id: 'notes', label: 'Important Notes', icon: Info }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'itinerary':
        return (
          <div className="space-y-4">
            {currentData.dailyItinerary.map((day) => (
              <div
                key={day.day}
                className="overflow-hidden transition-all bg-white border border-gray-200 shadow-sm rounded-xl"
              >
                <button
                  onClick={() => setExpandedDay(expandedDay === day.day ? null : day.day)}
                  className="flex items-center justify-between w-full p-5 transition-colors duration-200 bg-gradient-to-r from-blue-50 to-white hover:from-blue-100"
                >
                  <div className='text-left'>
                    <h3 className="text-xl font-semibold text-blue-800">Day {day.day}</h3>
                    <p className="mt-1 text-sm text-gray-700">{day.title}</p>
                  </div>
                  {expandedDay === day.day
                    ? <ChevronUp className="w-5 h-5 text-blue-600" />
                    : <ChevronDown className="w-5 h-5 text-blue-600" />}
                </button>
                <div className={`transition-all duration-500 ${expandedDay === day.day ? 'max-h-96 p-5' : 'max-h-0 p-0'} bg-blue-50`}>
                  <ul className="space-y-2 overflow-hidden">
                    {day.activities.map((activity, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <Clock className="w-4 h-4 mt-1 text-blue-500" />
                        <span className="text-gray-800">{activity}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        );

      case 'inclusions':
      case 'exclusions':
      case 'force-majeure':
      case 'notes': {
        const keyMap = {
          inclusions: 'inclusions',
          exclusions: 'exclusions',
          'force-majeure': 'forceMajeure',
          notes: 'importantNotes'
        };
        const iconMap = {
          inclusions: Check,
          exclusions: XCircle,
          'force-majeure': AlertTriangle,
          notes: Info
        };
        const items = currentData[keyMap[activeTab]];
        const Icon = iconMap[activeTab];

        const bgColor =
          activeTab === 'inclusions' ? 'bg-green-50 border-green-400' :
          activeTab === 'exclusions' ? 'bg-red-50 border-red-400' :
          activeTab === 'force-majeure' ? 'bg-yellow-50 border-yellow-400' :
          'bg-blue-50 border-blue-400';

        const iconColor =
          activeTab === 'inclusions' ? 'text-green-600' :
          activeTab === 'exclusions' ? 'text-red-600' :
          activeTab === 'force-majeure' ? 'text-yellow-600' :
          'text-blue-600';

        return (
          <div className={`p-6 rounded-xl border-l-4 shadow-sm ${bgColor}`}>
            <ul className="space-y-3">
              {items.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Icon className={`w-5 h-5 mt-0.5 ${iconColor}`} />
                  <span className="text-gray-800">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        );
      }

      default:
        return null;
    }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-6xl px-4 mx-auto">
        <div className="mb-10 text-center">
          <div className="flex items-center justify-center gap-3 mb-3">
            <MapPin className="w-6 h-6 text-blue-600" />
            <h2 className="text-4xl font-bold text-gray-900">{itineraryData.title}</h2>
          </div>
          

          <div className="mt-6">
            <select
              className="px-5 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={selectedTripType}
              onChange={(e) => {
                setSelectedTripType(e.target.value);
                setExpandedDay(null);
              }}
            >
              {tripTypeKeys.map((type) => (
                <option key={type} value={type}>
                  {type.charAt(0).toUpperCase() + type.slice(1)} Trip
                </option>
              ))}
            </select>
          </div>
        </div>

        <p className="text-lg text-center text-gray-600">{itineraryData.duration}</p>

        <div className='mb-10 text-center'>
          {currentData.price && (
            <p className="mt-2 text-xl font-semibold text-blue-700">
              Price: {currentData.price}
            </p>
          )}
        </div>

        <div className="overflow-hidden bg-white border border-gray-200 shadow-xl rounded-2xl">
          <nav className="flex overflow-x-auto bg-white border-b border-gray-100">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-4 font-medium text-sm whitespace-nowrap transition-all duration-300 border-b-2 ${
                  activeTab === tab.id
                    ? 'text-blue-600 border-blue-600 bg-blue-50'
                    : 'text-gray-600 border-transparent hover:text-blue-600 hover:bg-gray-50'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </nav>
          <div className="p-8 bg-white">{renderTabContent()}</div>
        </div>
      </div>
    </section>
  );
};

export default Itinerary;

'use client';

import { useState } from 'react';
import Navigation from "../components/Navigations";

export default function Track() {
  const [trackingNumber, setTrackingNumber] = useState('');
  const [showResults, setShowResults] = useState(false);

  const handleTrack = () => {
    if (trackingNumber.trim()) {
      setShowResults(true);
      console.log('Tracking:', trackingNumber);
    }
  };

  const trackingData = {
    trackingNumber: 'ZC123456789',
    status: 'In Transit',
    estimatedDelivery: 'Oct 15, 2025',
    currentLocation: 'Distribution Center - New York',
    timeline: [
      {
        status: 'Delivered',
        location: 'Customer Address',
        date: 'Oct 15, 2025',
        time: '2:30 PM',
        completed: false,
        active: false
      },
      {
        status: 'Out for Delivery',
        location: 'Local Delivery Hub',
        date: 'Oct 15, 2025',
        time: '8:00 AM',
        completed: false,
        active: false
      },
      {
        status: 'In Transit',
        location: 'Distribution Center - New York',
        date: 'Oct 14, 2025',
        time: '6:45 PM',
        completed: true,
        active: true
      },
      {
        status: 'In Transit',
        location: 'Sorting Facility - Chicago',
        date: 'Oct 13, 2025',
        time: '11:20 AM',
        completed: true,
        active: false
      },
      {
        status: 'Package Received',
        location: 'Origin Hub - Los Angeles',
        date: 'Oct 12, 2025',
        time: '9:15 AM',
        completed: true,
        active: false
      }
    ]
  };

  return (
    <div>
      <Navigation />
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-gray-700 via-gray-600 to-orange-600 py-20">
          <div className="max-w-4xl mx-auto px-8 text-center">
            <h1 className="text-5xl font-bold text-white mb-4">
              Track Your Package
            </h1>
            <p className="text-xl text-white mb-12">
              Enter your tracking number to see real-time updates on your shipment
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 max-w-3xl mx-auto">
              <div className="flex-1 w-full relative">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleTrack()}
                  placeholder="Enter tracking number (e.g., ZC123456789)"
                  className="w-full pl-12 pr-4 py-4 text-gray-900 bg-white border-2 border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-white shadow-lg"
                />
              </div>
              <button
                onClick={handleTrack}
                className="w-full sm:w-auto px-8 py-4 bg-white text-gray-900 font-semibold rounded-lg hover:bg-gray-100 transition-all shadow-lg"
              >
                Track Package
              </button>
            </div>
          </div>
        </div>

        {showResults && (
          <div className="max-w-6xl mx-auto px-8 py-12">
            <div className="bg-white rounded-xl shadow-md p-8 mb-8">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">
                    Tracking: {trackingData.trackingNumber}
                  </h2>
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
                    {trackingData.status}
                  </span>
                </div>
                <div className="mt-4 md:mt-0 text-left md:text-right">
                  <p className="text-gray-600 text-sm mb-1">Estimated Delivery</p>
                  <p className="text-2xl font-bold text-orange-600">{trackingData.estimatedDelivery}</p>
                </div>
              </div>
              
              <div className="border-t pt-6">
                <p className="text-gray-600 mb-1">Current Location</p>
                <p className="text-xl font-semibold text-gray-900">{trackingData.currentLocation}</p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-8">Shipment Timeline</h3>
              
              <div className="relative">
                {trackingData.timeline.map((item, index) => (
                  <div key={index} className="flex gap-6 mb-8 last:mb-0">
                    <div className="flex flex-col items-center">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        item.active 
                          ? 'bg-orange-600 ring-4 ring-orange-200' 
                          : item.completed 
                          ? 'bg-green-600' 
                          : 'bg-gray-300'
                      }`}>
                        {item.completed ? (
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        ) : (
                          <div className="w-3 h-3 bg-white rounded-full"></div>
                        )}
                      </div>
                      {index !== trackingData.timeline.length - 1 && (
                        <div className={`w-0.5 h-16 ${item.completed ? 'bg-green-600' : 'bg-gray-300'}`}></div>
                      )}
                    </div>

                    <div className="flex-1 pb-8">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className={`text-lg font-semibold ${item.active ? 'text-orange-600' : 'text-gray-900'}`}>
                          {item.status}
                        </h4>
                        <span className="text-sm text-gray-500">{item.time}</span>
                      </div>
                      <p className="text-gray-600 mb-1">{item.location}</p>
                      <p className="text-sm text-gray-500">{item.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="max-w-6xl mx-auto px-8 py-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            How to Track Your Package
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-md text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-orange-600">1</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Get Your Tracking Number
              </h3>
              <p className="text-gray-600">
                You'll receive a tracking number via email or SMS after your package is shipped
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-orange-600">2</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Enter the Number
              </h3>
              <p className="text-gray-600">
                Type or paste your tracking number in the search bar above
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-orange-600">3</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                View Real-time Updates
              </h3>
              <p className="text-gray-600">
                See detailed tracking information and estimated delivery time
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white py-16">
          <div className="max-w-4xl mx-auto px-8">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
              Frequently Asked Questions
            </h2>
            
            <div className="space-y-6">
              <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  How long does it take for tracking information to appear?
                </h3>
                <p className="text-gray-600">
                  Tracking information typically appears within 24 hours of your package being picked up. If you don't see any updates after 24 hours, please contact our support team.
                </p>
              </div>

              <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  What do the different tracking statuses mean?
                </h3>
                <p className="text-gray-600 mb-3">
                  Here are the most common tracking statuses:
                </p>
                <div className="space-y-2 text-gray-600">
                  <p><strong>Package Received:</strong> We've received your package at our facility</p>
                  <p><strong>In Transit:</strong> Your package is on its way to the destination</p>
                  <p><strong>Out for Delivery:</strong> Your package is with a driver and will be delivered today</p>
                  <p><strong>Delivered:</strong> Your package has been successfully delivered</p>
                </div>
              </div>

              <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  My tracking hasn't updated in a while. What should I do?
                </h3>
                <p className="text-gray-600">
                  Packages can sometimes spend a day or two in transit without scanning updates. If your tracking hasn't updated for more than 3 business days, contact our support at support@zeacargo.com or call +1 (555) 123-4567.
                </p>
              </div>

              <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Can I track multiple packages at once?
                </h3>
                <p className="text-gray-600">
                  Yes! Simply separate multiple tracking numbers with commas or spaces in the search bar. You can track up to 10 packages simultaneously.
                </p>
              </div>

              <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  What if I lost my tracking number?
                </h3>
                <p className="text-gray-600">
                  If you've lost your tracking number, check your email or SMS for the shipping confirmation. You can also log into your dashboard to view all your shipments.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-gray-700 to-orange-600 py-16">
          <div className="max-w-4xl mx-auto px-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Need Help with Your Shipment?
            </h2>
            <p className="text-xl text-white mb-8">
              Our customer support team is available 24/7 to assist you
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-3 bg-white text-gray-900 font-semibold rounded-lg hover:bg-gray-100 transition-colors">
                Contact Support
              </button>
              <button className="px-8 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-gray-900 transition-colors">
                Live Chat
              </button>
            </div>
          </div>
        </div>

        <footer className="bg-gray-800 text-white py-12">
          <div className="max-w-7xl mx-auto px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <div className="flex items-center gap-0.5 mb-4">
                  <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                  <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                  <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                  <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                  <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                </div>
                <p className="text-gray-400 text-sm">
                  Fast, reliable, and secure courier services for all your delivery needs.
                </p>
              </div>

              <div>
                <h4 className="font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2 text-gray-400 text-sm">
                  <li><a href="/" className="hover:text-white transition-colors">Home</a></li>
                  <li><a href="/track" className="hover:text-white transition-colors">Track Package</a></li>
                  <li><a href="/dashboard" className="hover:text-white transition-colors">Dashboard</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-4">Services</h4>
                <ul className="space-y-2 text-gray-400 text-sm">
                  <li>Express Delivery</li>
                  <li>International Shipping</li>
                  <li>Real-time Tracking</li>
                  <li>Secure Handling</li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-4">Contact Us</h4>
                <ul className="space-y-2 text-gray-400 text-sm">
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    support@zeacargo.com
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    +1 (555) 123-4567
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    123 Delivery St, City
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
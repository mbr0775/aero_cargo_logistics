// pages/newbooking/page.js
'use client';

import React, { useState } from 'react';
import Navigation from "../components/Navigations";

export default function NewBooking() {
  const [fromLocation, setFromLocation] = useState('');
  const [toLocation, setToLocation] = useState('');
  const [weight, setWeight] = useState('');
  const [dimensions, setDimensions] = useState({ length: '', width: '', height: '' });
  const [service, setService] = useState('Express');
  const [pickupDate, setPickupDate] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the form data to a backend
    console.log({ fromLocation, toLocation, weight, dimensions, service, pickupDate, name, email, phone });
    setSubmitted(true);
  };

  return (
    <div>
      <Navigation />
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-8 py-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">New Booking</h1>
          
          <div className="bg-white rounded-2xl p-8 shadow-xl max-w-4xl mx-auto">
            {submitted ? (
              <div className="text-center">
                <h2 className="text-2xl font-semibold text-green-600 mb-4">Booking Submitted!</h2>
                <p className="text-gray-600">Your shipment booking has been received. We'll send you a confirmation email shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-4">Shipment Details</h2>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">From</label>
                        <input 
                          type="text" 
                          value={fromLocation}
                          onChange={(e) => setFromLocation(e.target.value)}
                          placeholder="Pickup location"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-700 focus:border-transparent outline-none"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">To</label>
                        <input 
                          type="text"
                          value={toLocation}
                          onChange={(e) => setToLocation(e.target.value)}
                          placeholder="Delivery destination"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-700 focus:border-transparent outline-none"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Weight (kg)</label>
                        <input 
                          type="number"
                          value={weight}
                          onChange={(e) => setWeight(e.target.value)}
                          placeholder="0.0"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-700 focus:border-transparent outline-none"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Dimensions (cm)</label>
                        <div className="grid grid-cols-3 gap-2">
                          <input 
                            type="number"
                            value={dimensions.length}
                            onChange={(e) => setDimensions({...dimensions, length: e.target.value})}
                            placeholder="Length"
                            className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-700 focus:border-transparent outline-none"
                          />
                          <input 
                            type="number"
                            value={dimensions.width}
                            onChange={(e) => setDimensions({...dimensions, width: e.target.value})}
                            placeholder="Width"
                            className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-700 focus:border-transparent outline-none"
                          />
                          <input 
                            type="number"
                            value={dimensions.height}
                            onChange={(e) => setDimensions({...dimensions, height: e.target.value})}
                            placeholder="Height"
                            className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-700 focus:border-transparent outline-none"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Service Type</label>
                        <select 
                          value={service}
                          onChange={(e) => setService(e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-700 focus:border-transparent outline-none"
                          required
                        >
                          <option>Express</option>
                          <option>Standard</option>
                          <option>Economy</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Pickup Date</label>
                        <input 
                          type="date"
                          value={pickupDate}
                          onChange={(e) => setPickupDate(e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-700 focus:border-transparent outline-none"
                          required
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-4">Contact Information</h2>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Name</label>
                        <input 
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your full name"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-700 focus:border-transparent outline-none"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                        <input 
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="your.email@example.com"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-700 focus:border-transparent outline-none"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Phone</label>
                        <input 
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+1 (555) 123-4567"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-700 focus:border-transparent outline-none"
                          required
                        />
                      </div>
                    </div>
                  </div>
                </div>
                
                <button 
                  type="submit"
                  className="w-full px-6 py-4 bg-gradient-to-r from-amber-700 to-amber-900 text-white font-bold rounded-xl hover:from-amber-800 hover:to-amber-950 transition-all duration-200 shadow-xl hover:shadow-2xl"
                >
                  Submit Booking
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
'use client';

import React from 'react';
import Navigation from "../components/Navigations";
import Link from 'next/link';

export default function Home() {
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);
  const [fromLocation, setFromLocation] = React.useState('');
  const [toLocation, setToLocation] = React.useState('');
  const [weight, setWeight] = React.useState('');
  const [service, setService] = React.useState('Express');
  
  // Assume isLoggedIn comes from auth context or similar
  const [isLoggedIn] = React.useState(true); // Set to true for demo; in production, use actual auth
  
  const heroSlides = [
    {
      image: 'https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=1920&q=80',
      title: 'Fast & Reliable Delivery',
      subtitle: 'Your packages delivered on time, every time'
    },
    {
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1920&q=80',
      title: 'Global Shipping Solutions',
      subtitle: 'Connect your business to the world with our cargo services'
    },
    {
      image: 'https://images.unsplash.com/photo-1494412519320-aa613dfb7738?w=1920&q=80',
      title: 'Express Delivery Service',
      subtitle: 'Same-day and next-day delivery options available'
    },
    {
      image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=1920&q=80',
      title: 'Advanced Warehouse Solutions',
      subtitle: 'Secure storage and efficient logistics management'
    },
    {
      image: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=1920&q=80',
      title: 'Air Cargo Services',
      subtitle: 'Fast international shipping via air freight'
    },
    {
      image: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=1920&q=80',
      title: 'Door-to-Door Delivery',
      subtitle: 'Convenient pickup and delivery at your doorstep'
    }
  ];

  // Mock data for recent packages; in production, fetch from API or database
  const recentPackages = [
    {
      id: 1,
      trackingNumber: 'ZEA123456789',
      status: 'In Transit',
      lastUpdate: 'October 12, 2025',
      destination: 'New York, NY'
    },
    {
      id: 2,
      trackingNumber: 'ZEA987654321',
      status: 'Out for Delivery',
      lastUpdate: 'October 13, 2025',
      destination: 'Los Angeles, CA'
    },
    {
      id: 3,
      trackingNumber: 'ZEA456789123',
      status: 'Delivered',
      lastUpdate: 'October 11, 2025',
      destination: 'Chicago, IL'
    },
    {
      id: 4,
      trackingNumber: 'ZEA789123456',
      status: 'Processing',
      lastUpdate: 'October 10, 2025',
      destination: 'Miami, FL'
    }
  ];

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        (prevIndex + 1) % heroSlides.length
      );
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const handleCalculatePrice = () => {
    console.log('Calculate price clicked');
  };

  return (
    <div>
      <Navigation />
      <div className="min-h-screen bg-white">
        {/* Hero Section with Background Carousel */}
        <div className="relative bg-white overflow-hidden" style={{ height: '700px' }}>
          {/* Background Images */}
          {heroSlides.map((slide, index) => (
            <div
              key={index}
              className="absolute inset-0 transition-opacity duration-1000"
              style={{
                opacity: currentImageIndex === index ? 1 : 0,
                backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${slide.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            />
          ))}
          
          {/* Content Overlay */}
          <div className="relative z-10 max-w-7xl mx-auto px-8 py-20 text-center h-full flex flex-col justify-center">
            {heroSlides.map((slide, index) => (
              <div
                key={index}
                className={`absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-1000 ${
                  currentImageIndex === index ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <h1 className="text-6xl font-bold text-white mb-6 drop-shadow-lg px-4">
                  {slide.title}
                </h1>
                <p className="text-2xl text-white drop-shadow-md px-4">
                  {slide.subtitle}
                </p>
              </div>
            ))}
            
            {/* Image Indicators */}
            <div className="flex justify-center gap-2 mt-auto">
              {heroSlides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all cursor-pointer ${
                    currentImageIndex === index 
                      ? 'bg-white w-8' 
                      : 'bg-white/50 hover:bg-white/75'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Shipping Booking Banner */}
        <div className="max-w-7xl mx-auto px-8 py-16">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-700 via-amber-800 to-amber-900 p-12 shadow-2xl">
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-5 rounded-full -ml-24 -mb-24"></div>
            
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              {/* Left Content */}
              <div className="text-white">
                <div className="inline-block px-4 py-1 bg-white/20 rounded-full text-sm font-semibold mb-4 backdrop-blur-sm">
                  🚀 New Service Available
                </div>
                <h2 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
                  Ship Your Package with Confidence
                </h2>
                <p className="text-xl text-white/90 mb-6">
                  Book your shipment in minutes. Get instant quotes, schedule pickups, and enjoy hassle-free delivery worldwide.
                </p>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-lg">Instant price calculator</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-lg">Free doorstep pickup</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-lg">Real-time tracking included</span>
                  </li>
                </ul>
                <Link href="/booking">
                  <button className="px-8 py-4 bg-white text-amber-800 text-lg font-bold rounded-xl hover:bg-gray-50 active:scale-95 transition-all duration-200 shadow-xl hover:shadow-2xl flex items-center gap-2">
                    Book a Shipment
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </button>
                </Link>
              </div>

              {/* Right Content - Quick Quote Form */}
              <div className="bg-white rounded-2xl p-8 shadow-xl">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Get Instant Quote</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">From</label>
                    <input 
                      type="text" 
                      value={fromLocation}
                      onChange={(e) => setFromLocation(e.target.value)}
                      placeholder="Pickup location"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-700 focus:border-transparent outline-none"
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
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Weight (kg)</label>
                      <input 
                        type="number"
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                        placeholder="0.0"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-700 focus:border-transparent outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Service</label>
                      <select 
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-700 focus:border-transparent outline-none"
                      >
                        <option>Express</option>
                        <option>Standard</option>
                        <option>Economy</option>
                      </select>
                    </div>
                  </div>
                  <button 
                    onClick={handleCalculatePrice}
                    className="w-full px-6 py-3 bg-gradient-to-r from-amber-700 to-amber-900 text-white font-bold rounded-lg hover:from-amber-800 hover:to-amber-950 transition-all duration-200 shadow-lg hover:shadow-xl"
                  >
                    Calculate Price
                  </button>
                </div>
                <p className="text-center text-sm text-gray-500 mt-4">
                  💳 No payment required for quote
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* App Features Showcase */}
        <div className="max-w-7xl mx-auto px-8 py-16">
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">App Features Showcase</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Live Updates */}
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-700 to-amber-900 flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 text-center mb-4">
                Live Updates
              </h3>
              <p className="text-gray-600 text-center">
                Get notified instantly when status changes
              </p>
            </div>

            {/* Multiple Tracking */}
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-700 to-amber-900 flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                  </svg>
                </div>
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 text-center mb-4">
                Multiple Tracking
              </h3>
              <p className="text-gray-600 text-center">
                Track all your packages in one place
              </p>
            </div>

            {/* Delivery Alerts */}
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-700 to-amber-900 flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 text-center mb-4">
                Delivery Alerts
              </h3>
              <p className="text-gray-600 text-center">
                SMS/Email notifications
              </p>
            </div>

            {/* Proof of Delivery */}
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-700 to-amber-900 flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 text-center mb-4">
                Proof of Delivery
              </h3>
              <p className="text-gray-600 text-center">
                View signatures and photos
              </p>
            </div>

            {/* History Access */}
            <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-700 to-amber-900 flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 text-center mb-4">
                History Access
              </h3>
              <p className="text-gray-600 text-center">
                View all past deliveries
              </p>
            </div>
          </div>
        </div>

        {/* Recent Activity Feed (if logged in) */}
        {isLoggedIn && (
          <div className="max-w-7xl mx-auto px-8 py-16 bg-gray-50">
            <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">Recent Activity Feed</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {recentPackages.map((pkg) => (
                <div key={pkg.id} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{pkg.trackingNumber}</h3>
                  <p className="text-gray-600 mb-1">Status: <span className="font-medium">{pkg.status}</span></p>
                  <p className="text-gray-600 mb-1">Destination: {pkg.destination}</p>
                  <p className="text-sm text-gray-500">Last Update: {pkg.lastUpdate}</p>
                </div>
              ))}
            </div>
            <div className="text-center mt-8">
              <Link href="/dashboard">
                <button className="px-6 py-3 bg-amber-700 text-white text-lg font-semibold rounded-md hover:bg-amber-800 transition-all duration-200 shadow-lg hover:shadow-xl">
                  View all in Dashboard
                </button>
              </Link>
            </div>
          </div>
        )}

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-amber-800 via-amber-700 to-amber-900 py-20">
          <div className="max-w-7xl mx-auto px-8 text-center">
            <h2 className="text-4xl font-bold text-white mb-4">
              Ready to Track Your Package?
            </h2>
            <p className="text-xl text-white mb-8">
              Join thousands of satisfied customers who trust Zea Cargo
            </p>
            <Link href="/track">
              <button className="px-8 py-3 bg-white text-gray-900 text-lg font-semibold rounded-md hover:bg-gray-100 active:scale-95 active:bg-gray-200 transition-all duration-200 cursor-pointer shadow-lg hover:shadow-xl">
                Track Now
              </button>
            </Link>
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-gray-800 text-white py-12">
          <div className="max-w-7xl mx-auto px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {/* Company Info */}
              <div>
                <div className="flex items-center gap-0.5 mb-4">
                  <div className="w-2 h-2 rounded-full bg-amber-700"></div>
                  <div className="w-2 h-2 rounded-full bg-amber-700"></div>
                  <div className="w-2 h-2 rounded-full bg-amber-700"></div>
                  <div className="w-2 h-2 rounded-full bg-amber-700"></div>
                  <div className="w-2 h-2 rounded-full bg-amber-700"></div>
                </div>
                <p className="text-gray-400 text-sm">
                  Fast, reliable, and secure courier services for all your delivery needs.
                </p>
              </div>

              {/* Quick Links */}
              <div>
                <h4 className="font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2 text-gray-400 text-sm">
                  <li><a href="/" className="hover:text-white transition-colors cursor-pointer">Home</a></li>
                  <li><a href="/track" className="hover:text-white transition-colors cursor-pointer">Track Package</a></li>
                  <li><a href="/dashboard" className="hover:text-white transition-colors cursor-pointer">Dashboard</a></li>
                </ul>
              </div>

              {/* Services */}
              <div>
                <h4 className="font-semibold mb-4">Services</h4>
                <ul className="space-y-2 text-gray-400 text-sm">
                  <li>Express Delivery</li>
                  <li>International Shipping</li>
                  <li>Real-time Tracking</li>
                  <li>Secure Handling</li>
                </ul>
              </div>

              {/* Contact Us */}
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
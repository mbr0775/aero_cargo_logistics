'use client';

import { useState } from 'react';
import Navigation from "../components/Navigations";
import Link from 'next/link';

export default function Dashboard() {
  const [shipments] = useState([
    {
      id: 'ZC123456789',
      from: 'New York, NY',
      to: 'Los Angeles, CA',
      date: 'Dec 12, 2025',
      status: 'In Transit',
      statusColor: 'bg-orange-100 text-orange-600'
    },
    {
      id: 'ZC987654321',
      from: 'Miami, FL',
      to: 'Seattle, WA',
      date: 'Dec 11, 2025',
      status: 'Out for Delivery',
      statusColor: 'bg-blue-100 text-blue-600'
    }
  ]);

  return (
    <div>
        <Navigation />
      <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-8 py-12 mt-10">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Welcome back, <span className="text-orange-600">John!</span>
          </h1>
          <p className="text-gray-600 text-lg">
            Here's what's happening with your shipments
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          {/* Total Shipments */}
          <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Total Shipments</p>
                <p className="text-3xl font-bold text-gray-900">24</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-gray-600 to-orange-600 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
            </div>
          </div>

          {/* In Transit */}
          <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">In Transit</p>
                <p className="text-3xl font-bold text-gray-900">5</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-gray-600 to-orange-600 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Delivered */}
          <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">Delivered</p>
                <p className="text-3xl font-bold text-gray-900">18</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-gray-600 to-orange-600 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>

          {/* This Month */}
          <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">This Month</p>
                <p className="text-3xl font-bold text-gray-900">+12</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-gray-600 to-orange-600 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Shipments */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">Recent Shipments</h2>
                <Link href="/newbooking">
                  <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-md transition-colors hover:scale-105 active:scale-95 transition-all duration-200 ease-in-out hover:shadow-md">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    New Shipment
                  </button>
                </Link>
              </div>
            </div>

            <div className="divide-y divide-gray-200">
              {shipments.map((shipment) => (
                <div key={shipment.id} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">
                          {shipment.id}
                        </h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${shipment.statusColor}`}>
                          {shipment.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600 text-sm">
                        <span>{shipment.from}</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                        <span>{shipment.to}</span>
                      </div>
                      <p className="text-gray-500 text-sm mt-1">{shipment.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions Sidebar */}
          <div className="space-y-6">
            {/* Track Package Card */}
            <div className="bg-gradient-to-br from-gray-700 to-orange-600 rounded-lg p-6 text-white">
              <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
              <Link href="/track">
                <button className="w-full bg-white text-gray-900 font-medium py-3 px-4 rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center gap-2 mb-3 hover:scale-105 active:scale-95 transition-all duration-200 ease-in-out hover:shadow-lg">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                  Track Package
                </button>
              </Link>
              <Link href="/newbooking">
                <button className="w-full bg-white/10 backdrop-blur text-white font-medium py-3 px-4 rounded-lg hover:bg-white/20 transition-colors flex items-center justify-center gap-2 hover:scale-105 active:scale-95 transition-all duration-200 ease-in-out hover:shadow-lg">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  New Booking
                </button>
              </Link>
            </div>

            {/* Need Help Card */}
            <div className="bg-gray-800 rounded-lg p-6 text-white">
              <h3 className="text-lg font-semibold mb-2">Need Help?</h3>
              <p className="text-gray-300 text-sm mb-4">
                Contact our support team for any assistance
              </p>
              <Link href="/contactsupport">
                <button className="w-full bg-white text-gray-900 font-medium py-3 px-4 rounded-lg hover:bg-gray-100 transition-colors hover:scale-105 active:scale-95 transition-all duration-200 ease-in-out hover:shadow-lg">
                  Contact Support
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>

  );
}
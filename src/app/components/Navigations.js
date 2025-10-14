'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Activity, LayoutDashboard, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navigation() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path) => {
    return pathname === path;
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-sm bg-[#A35A46]/95 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/home" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                <Home className="w-5 h-5 text-[#A35A46]" />
              </div>
              <span className="text-white text-lg font-semibold hidden sm:block">Zea Cargo</span>
            </Link>
          </div>

          {/* Center Navigation Links */}
          <div className="hidden lg:flex items-center gap-8 absolute left-1/2 transform -translate-x-1/2">
            <Link
              href="/home"
              className={`text-sm font-medium transition-all relative pb-1 hover:scale-110 ${
                isActive('/home') 
                  ? 'text-white after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-white after:rounded-full' 
                  : 'text-white/70 hover:text-white'
              }`}
            >
              Home
            </Link>
            <Link
              href="/track"
              className={`text-sm font-medium transition-all relative pb-1 hover:scale-110 ${
                isActive('/track') 
                  ? 'text-white after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-white after:rounded-full' 
                  : 'text-white/70 hover:text-white'
              }`}
            >
              Track
            </Link>
            <Link
              href="/dashboard"
              className={`text-sm font-medium transition-all relative pb-1 hover:scale-110 ${
                isActive('/dashboard') 
                  ? 'text-white after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-white after:rounded-full' 
                  : 'text-white/70 hover:text-white'
              }`}
            >
              Dashboard
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="lg:hidden text-white hover:text-white/80 transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>

          {/* Right Side Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              href="/login"
              className="px-4 py-2 text-white/90 text-sm font-medium hover:text-white transition-colors"
            >
              Login
            </Link>
            <Link
              href="/signup"
              className="px-5 py-2 bg-white/20 backdrop-blur-sm text-white text-sm font-medium rounded-full hover:bg-white/30 transition-colors border border-white/30"
            >
              Sign Up
            </Link>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-white/10">
            <div className="flex flex-col gap-2">
              <Link
                href="/home"
                onClick={closeMobileMenu}
                className={`flex items-center gap-3 px-4 py-3 text-base font-medium transition-all rounded-lg hover:scale-105 ${
                  isActive('/home') 
                    ? 'text-white bg-white/20 border-l-4 border-white' 
                    : 'text-white/70 hover:text-white hover:bg-white/5'
                }`}
              >
                <Home className="w-5 h-5" />
                <span>Home</span>
              </Link>
              <Link
                href="/track"
                onClick={closeMobileMenu}
                className={`flex items-center gap-3 px-4 py-3 text-base font-medium transition-all rounded-lg hover:scale-105 ${
                  isActive('/track') 
                    ? 'text-white bg-white/20 border-l-4 border-white' 
                    : 'text-white/70 hover:text-white hover:bg-white/5'
                }`}
              >
                <Activity className="w-5 h-5" />
                <span>Track</span>
              </Link>
              <Link
                href="/dashboard"
                onClick={closeMobileMenu}
                className={`flex items-center gap-3 px-4 py-3 text-base font-medium transition-all rounded-lg hover:scale-105 ${
                  isActive('/dashboard') 
                    ? 'text-white bg-white/20 border-l-4 border-white' 
                    : 'text-white/70 hover:text-white hover:bg-white/5'
                }`}
              >
                <LayoutDashboard className="w-5 h-5" />
                <span>Dashboard</span>
              </Link>
              
              <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-white/10">
                <Link
                  href="/login"
                  onClick={closeMobileMenu}
                  className="px-4 py-3 text-white/90 text-base font-medium hover:text-white text-center transition-colors rounded-lg hover:bg-white/5"
                >
                  Login
                </Link>
                <Link
                  href="/signup"
                  onClick={closeMobileMenu}
                  className="px-4 py-3 bg-white/20 backdrop-blur-sm text-white text-base font-medium rounded-full hover:bg-white/30 text-center transition-colors border border-white/30"
                >
                  Sign Up
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
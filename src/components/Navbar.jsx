import React, { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo / Nom */}
        <h1 className="text-2xl font-bold text-gray-800">ANDRINIAINA Voninirina Mirana</h1>

        {/* Menu desktop */}
        <ul className="hidden md:flex gap-8 text-gray-700 font-medium">
          <li>
            <a href="#hero" className="hover:text-indigo-600 transition-colors">Accueil</a>
          </li>
          <li>
            <a href="#projets" className="hover:text-indigo-600 transition-colors">Projects</a>
          </li>
          <li>
            <a href="#contact" className="hover:text-indigo-600 transition-colors">Contact</a>
          </li>
        </ul>

        {/* Menu mobile toggle */}
        <button
          className="md:hidden text-gray-700 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
            </svg>
          )}
        </button>
      </div>

      {isOpen && (
        <ul className="md:hidden bg-white shadow-md flex flex-col gap-4 px-6 py-4 text-gray-700 font-medium">
          <li>
            <a href="#hero" className="hover:text-indigo-600 transition-colors">Accueil</a>
          </li>
          <li>
            <a href="#projets" className="hover:text-indigo-600 transition-colors">Projets</a>
          </li>
          <li>
            <a href="#contact" className="hover:text-indigo-600 transition-colors">Contact</a>
          </li>
        </ul>
      )}
    </nav>
  );
}

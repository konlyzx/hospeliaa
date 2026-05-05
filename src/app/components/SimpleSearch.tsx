"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FaSearch, FaMapMarkerAlt, FaBed, FaDollarSign } from 'react-icons/fa';

interface SimpleSearchProps {
  onSearch: (filters: {
    destination: string;
    bedrooms: string;
    budget: string;
  }) => void;
}

export default function SimpleSearch({ onSearch }: SimpleSearchProps) {
  const router = useRouter();
  const [filters, setFilters] = useState({
    destination: '',
    bedrooms: '',
    budget: ''
  });

  const handleSearch = () => {
    onSearch(filters);
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl p-2 flex flex-col md:flex-row gap-2 relative z-50">
      <div className="relative flex-1 p-4 rounded-2xl transition-colors cursor-pointer hover:bg-gray-50">
        <label htmlFor="destino" className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Dónde</label>
        <div className="flex items-center gap-2">
          <FaMapMarkerAlt className="text-gray-400" />
          <input
            id="destino"
            type="text"
            placeholder="Explora destinos en Cali"
            className="w-full bg-transparent font-bold text-gray-900 outline-none placeholder-gray-400"
            value={filters.destination}
            onChange={(e) => setFilters(prev => ({ ...prev, destination: e.target.value }))}
          />
        </div>
      </div>
      
      <div className="hidden md:block w-px bg-gray-200 my-2"></div>
      
      <div className="relative flex-1 md:max-w-[200px] p-4 rounded-2xl transition-colors cursor-pointer hover:bg-gray-50">
        <label htmlFor="habitaciones" className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Habitaciones</label>
        <div className="flex items-center gap-2">
          <FaBed className="text-gray-400" />
          <select
            id="habitaciones"
            className="w-full bg-transparent font-bold text-gray-900 outline-none cursor-pointer appearance-none"
            value={filters.bedrooms}
            onChange={(e) => setFilters(prev => ({ ...prev, bedrooms: e.target.value }))}
          >
            <option value="">Cualquiera</option>
            <option value="1">1 Habitación</option>
            <option value="2">2 Habitaciones</option>
            <option value="3">3+ Habitaciones</option>
          </select>
        </div>
      </div>
      
      <div className="hidden md:block w-px bg-gray-200 my-2"></div>
      
      <div className="relative flex-1 p-4 rounded-2xl transition-colors cursor-pointer hover:bg-gray-50">
        <label htmlFor="presupuesto" className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Presupuesto</label>
        <div className="flex items-center gap-2">
          <FaDollarSign className="text-gray-400" />
          <select
            id="presupuesto"
            className="w-full bg-transparent font-bold text-gray-900 outline-none cursor-pointer appearance-none"
            value={filters.budget}
            onChange={(e) => setFilters(prev => ({ ...prev, budget: e.target.value }))}
          >
            <option value="">Cualquier precio</option>
            <option value="2.8-3.6">$2.8M - $3.6M</option>
            <option value="4+">$4.0M+</option>
          </select>
        </div>
      </div>
      
      <button
        onClick={handleSearch}
        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-2xl shadow-lg flex items-center justify-center gap-2 transition-colors min-w-[120px]"
      >
        <FaSearch />
        <span>Buscar</span>
      </button>
    </div>
  );
}

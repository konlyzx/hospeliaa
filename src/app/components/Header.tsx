'use client'
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import PopupReserva from './PopupReserva';
import { trackReservationButtonClick } from '@/utils/googleAds';
import { usePathname } from 'next/navigation';
import { FaTh } from 'react-icons/fa';
import { useLanguage } from '@/contexts/LanguageContext';

// Componente de contador de favoritos
const FavoritesCounter = () => {
  const [favoritesCount, setFavoritesCount] = useState(0);

  useEffect(() => {
    const updateFavoritesCount = () => {
      const savedFavorites = localStorage.getItem('hospelia-favorites');
      if (savedFavorites) {
        const favorites = JSON.parse(savedFavorites);
        setFavoritesCount(favorites.length);
      } else {
        setFavoritesCount(0);
      }
    };

    updateFavoritesCount();
    window.addEventListener('storage', updateFavoritesCount);
    window.addEventListener('favoritesUpdated', updateFavoritesCount);

    return () => {
      window.removeEventListener('storage', updateFavoritesCount);
      window.removeEventListener('favoritesUpdated', updateFavoritesCount);
    };
  }, []);

  if (favoritesCount === 0) {
    return null;
  }

  return (
    <Link href="/favoritos">
      <motion.button 
        className="relative flex items-center space-x-2 px-3 py-2 text-gray-700 hover:text-blue-600 transition-colors duration-200"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <svg className="w-6 h-6 text-red-500" fill="currentColor" viewBox="0 0 24 24">
          <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
        {favoritesCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold min-w-5">
            {favoritesCount > 99 ? '99+' : favoritesCount}
          </span>
        )}
      </motion.button>
    </Link>
  );
};

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const pathname = usePathname();

  const isHomePage = pathname === '/';

  // Controlar el scroll para efectos visuales y comportamiento flotante
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevenir scroll del body cuando el menú está abierto
  useEffect(() => {
    if (isSidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isSidebarOpen]);

  const handleReservaClick = () => {
    trackReservationButtonClick();
    setShowPopup(true);
    setIsSidebarOpen(false);
  };

  const useDarkStyle = isScrolled || !isHomePage;
  const textColorClass = useDarkStyle ? 'text-gray-800 hover:text-blue-600' : 'text-white/95 hover:text-white';
  const languageButtonClass = useDarkStyle ? 'hover:bg-gray-100' : 'hover:bg-white/10';

  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-[100] bg-blue-600 text-white px-4 py-2 rounded-md shadow-lg font-bold transition-transform">
        Saltar al contenido principal
      </a>
      <header 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out border-b ${ 
          isScrolled 
            ? 'bg-white/70 backdrop-blur-2xl border-gray-200/50 shadow-[0_8px_32px_rgba(0,0,0,0.04)] py-3 supports-[backdrop-filter]:bg-white/60' 
            : !isHomePage  
              ? 'bg-white/70 backdrop-blur-md border-gray-200/50 py-4 shadow-sm' 
              : 'bg-transparent border-transparent py-5' 
        }`}
      >
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0 flex items-center gap-2 z-50 group">
              <div className="relative h-10 w-32 transition-transform duration-300 group-hover:scale-105">
                <img 
                  src="/img/logo-hospelia.webp" 
                  alt="Hospelia Logo" 
                  width={128}
                  height={40}
                  className={`w-full h-full object-contain object-left transition-all duration-500 ${!useDarkStyle ? 'brightness-0 invert' : ''}`} 
                  loading="eager"
                  decoding="async"
                />
              </div>
            </Link>
            
            {/* Right Menu */}
            <div className="flex items-center gap-4 md:gap-8">
              <nav role="navigation" className="hidden md:flex items-center gap-8">
                <Link 
                  href="/blog" 
                  className={`text-sm font-medium transition-colors duration-300 ${textColorClass}`}
                >
                  {t('nav.blog')}
                </Link>
                <Link 
                  href="/hazte-anfitrion" 
                  className={`text-sm font-medium transition-colors duration-300 ${textColorClass}`}
                >
                  {t('Hazte Anfitrión')}
                </Link>
              </nav>
              
              <div className="flex items-center gap-3">
                {/* Favorites Counter (Original Button) */}
                <div className={`${useDarkStyle ? '' : 'text-white'}`}>
                  <FavoritesCounter />
                </div>
                
                {/* Desktop CTA (Original Button Logic) */}
                <motion.button 
                  className="hidden md:inline-flex cursor-pointer px-4 lg:px-6 py-2 lg:py-3 border border-transparent rounded-full shadow-md text-sm lg:text-base font-medium text-white bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-300"
                  whileHover={{ scale: 1.05, boxShadow: "0 10px 25px -5px rgba(59, 130, 246, 0.4)" }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleReservaClick}
                >
                  <span className="hidden lg:inline">{t('Reserva Ahora')}</span>
                  <span className="lg:hidden cursor-pointer">Reservar</span>
                </motion.button>
                
                {/* Mobile Menu Toggle */}
                <button 
                  className={`md:hidden flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200/50 backdrop-blur-md bg-white/10 hover:bg-white/20 transition-all duration-300 ${textColorClass}`}
                  onClick={() => setIsSidebarOpen(true)}
                  aria-label="Abrir menú"
                  aria-expanded={isSidebarOpen}
                >
                  <FaTh size={16} />
                  <span className="text-sm font-semibold">Menú</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile full screen menu */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Menú de navegación"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed inset-0 z-[2000] flex flex-col bg-[#e6ecdc] text-[#10342e] md:hidden"
          >
            <div className="flex h-20 shrink-0 items-center justify-between px-6">
              <Link href="/" onClick={() => setIsSidebarOpen(false)} aria-label="Hospelia, ir al inicio">
                <img
                  src="/img/logo-hospelia.webp"
                  alt="Hospelia"
                  width={128}
                  height={40}
                  className="h-10 w-32 object-contain object-left"
                />
              </Link>
              <button
                type="button"
                onClick={() => setIsSidebarOpen(false)}
                aria-label="Cerrar menú"
                className="flex h-11 w-11 items-center justify-center text-3xl font-light leading-none"
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>

            <nav aria-label="Navegación móvil" className="min-h-0 flex-1 overflow-y-auto px-6 pt-1 pb-6">
              {[
                { href: '/', label: 'Inicio' },
                { href: '/#propiedades', label: 'Alojamientos' },
                { href: '/blog', label: t('nav.blog') },
                { href: '/hazte-anfitrion', label: t('nav.host') },
                { href: '/favoritos', label: t('nav.favorites') },
                { href: '/sobre-nosotros', label: 'Sobre nosotros' },
                { href: '/ayuda', label: 'Ayuda' },
              ].map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setIsSidebarOpen(false)}
                  className="flex min-h-[62px] items-center border-b border-[#cad7c6] text-[22px] font-bold leading-tight tracking-[-0.02em]"
                >
                  {label}
                </Link>
              ))}
            </nav>

            <div className="shrink-0 px-6 pb-[max(32px,env(safe-area-inset-bottom))] pt-4">
              <button
                type="button"
                onClick={handleReservaClick}
                className="flex min-h-[53px] w-full items-center justify-center rounded-full bg-blue-600 px-6 text-base font-bold text-white transition-colors hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                {t('nav.bookNow')}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Popup de reserva (Original Component Logic) */}
      <React.Suspense fallback={null}>
        <PopupReserva isOpen={showPopup} onClose={() => setShowPopup(false)} popupId={22494} />
      </React.Suspense>
    </>
  );
}

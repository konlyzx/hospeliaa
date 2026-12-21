'use client'
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import PopupReserva from './PopupReserva';
import { trackReservationButtonClick } from '@/utils/googleAds';
import { usePathname } from 'next/navigation';
import { FaTh } from 'react-icons/fa';
import { useLanguage } from '@/contexts/LanguageContext';
import styles from './Header.module.css';

import FavoritesPanel from "./FavoritesPanel";
import favoriteStyles from "./FavoritesPanel.module.css";
import { useFavorites } from "@/lib/favorites";
import { Heart } from "lucide-react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [holidayReplay, setHolidayReplay] = useState(0);
  const replayHoliday = () => setHolidayReplay((frame) => frame + 1);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [favoritesOpen, setFavoritesOpen] = useState(false);
  const { favoriteIds } = useFavorites();
  const { language, t } = useLanguage();
  const pathname = usePathname();

  useEffect(() => {
    setFavoritesOpen(false);
    const openFromHash = () => {
      if (window.location.hash !== "#favoritos") return;
      setFavoritesOpen(true);
      setIsSidebarOpen(false);
      window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [pathname]);

  function showFavorites() {
    setIsSidebarOpen(false);
    setShowPopup(false);
    setFavoritesOpen(true);
  }

  const isHomePage = pathname === '/';
  const isHeroPage = isHomePage || pathname === '/blog' || pathname.startsWith('/blog/categoria/') || pathname === '/hazte-anfitrion';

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

    handleScroll();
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

  const isEnglish = language === "en";
  const nav = [
    { href: "/", label: isEnglish ? "Home" : "Inicio", active: isHomePage },
    { href: "/blog", label: t("nav.blog"), active: pathname === "/blog" || pathname.startsWith("/blog/") },
    { href: "/hazte-anfitrion", label: isEnglish ? "Hosts" : "Anfitriones", active: pathname === "/hazte-anfitrion" },
  ];
  const activeIndex = nav.findIndex((item) => item.active);

  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-[100] bg-blue-600 text-white px-4 py-2 rounded-md shadow-lg font-bold transition-transform">
        Saltar al contenido principal
      </a>
      <header
        data-site-header
        data-home-header={isHomePage || undefined}
        data-scrolled={isScrolled}
        data-over-image={(isHeroPage && !isScrolled) || undefined}
        className={styles.siteHeader}
      >
        <div className={styles.headerInner}>
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className={styles.brand + " relative flex shrink-0 items-center z-50"}
              onPointerEnter={(event) => { if (event.pointerType === "mouse") replayHoliday(); }}
              onFocus={(event) => { if (event.currentTarget.matches(":focus-visible")) replayHoliday(); }}>
              <img
                src="/img/logo-hospelia.webp"
                alt="Hospelia"
                width={128}
                height={40}
                className={styles.logo + " h-10 w-32 object-contain object-left"}
                loading="eager"
                decoding="async"
              />
              <span key={holidayReplay} data-holiday-hat className={styles.holidaySprite} aria-hidden="true" />
            </Link>

            <div className="flex items-center gap-4 md:gap-8">
              <nav aria-label={isEnglish ? "Main navigation" : "Navegaci\u00f3n principal"} className={styles.navigation}>
                <span aria-hidden="true" className={styles.navRail}>
                  <span data-nav-active className={styles.navActive} data-visible={activeIndex !== -1}
                    style={{ transform: `translateX(${Math.max(0, activeIndex) * 100}%)` }} />
                </span>
                {nav.map(({ href, label, active }) => (
                  <Link
                    key={href}
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={styles.navLink}
                  >
                    <span className={styles.navLabel}>{label}</span>
                  </Link>
                ))}
              </nav>

              <div className="flex items-center gap-3">
                <button type="button" data-open-favorites className={favoriteStyles.trigger} aria-haspopup="dialog"
                  aria-label={t('nav.favorites')} aria-expanded={favoritesOpen} onClick={showFavorites}>
                  <Heart size={21} aria-hidden="true" fill={favoriteIds.length ? "currentColor" : "none"} />
                  {favoriteIds.length > 0 && <span className={favoriteStyles.count} aria-hidden="true">
                    {favoriteIds.length > 99 ? "99+" : favoriteIds.length}
                  </span>}
                </button>

                <button
                  type="button"
                  className="hidden md:inline-flex cursor-pointer px-4 lg:px-6 py-2.5 rounded-full text-sm font-semibold text-white bg-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
                  onClick={handleReservaClick}
                >
                  <span className="hidden lg:inline">{t('Reserva Ahora')}</span>
                  <span className="lg:hidden">{language === 'en' ? 'Book' : 'Reservar'}</span>
                </button>

                {/* Mobile Menu Toggle */}
                <button 
                  className={styles.menuToggle + " md:hidden flex items-center gap-2 px-4 py-2 rounded-[8px]"}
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
                { href: '/blog', label: t('nav.blog') },
                { href: '/hazte-anfitrion', label: t('nav.host') },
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
              <button type="button" onClick={showFavorites}
                className="flex min-h-[62px] w-full items-center justify-between border-b border-[#cad7c6] text-[22px] font-bold">
                {t("nav.favorites")} <Heart size={20} aria-hidden="true" />
              </button>
            </nav>

            <div className="shrink-0 px-6 pb-[max(32px,env(safe-area-inset-bottom))] pt-4">
              <button
                type="button"
                onClick={handleReservaClick}
                className="flex min-h-[53px] w-full items-center justify-center rounded-full bg-blue-600 px-6 text-base font-bold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                {t('nav.bookNow')}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {favoritesOpen && <FavoritesPanel close={() => setFavoritesOpen(false)} />}

      {/* Popup de reserva (Original Component Logic) */}
      <React.Suspense fallback={null}>
        <PopupReserva isOpen={showPopup} onClose={() => setShowPopup(false)} popupId={22494} />
      </React.Suspense>
    </>
  );
}

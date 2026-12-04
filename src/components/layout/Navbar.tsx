'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Menu, X, ArrowUpRight, MessageCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { NAV_LINKS, SITE_CONFIG } from '@/lib/constants';
import { Button, SamneLogo } from '@/components/ui';

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Close drawer automatically on route changes
  useEffect(() => {
    setIsDrawerOpen(false);
  }, [pathname]);

  // Monitor scroll for subtle frosted glass / border transition
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll and handle Escape key when drawer is open
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isDrawerOpen) {
        setIsDrawerOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    if (isDrawerOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isDrawerOpen]);

  // Check if a link is currently active
  const isLinkActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return (
      pathname === href ||
      pathname.startsWith(`${href}/`) ||
      (href === '/format' && pathname.startsWith('/the-format')) ||
      (href === '/brands' && pathname.startsWith('/for-brands')) ||
      (href === '/about' && pathname.startsWith('/about-us'))
    );
  };

  const closeDrawer = () => {
    setIsDrawerOpen(false);
    menuButtonRef.current?.focus();
  };

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-40 transition-all duration-300',
          isScrolled
            ? 'bg-samne-bg/90 backdrop-blur-md border-b border-samne-border/80 shadow-card py-3'
            : 'bg-samne-bg/50 backdrop-blur-sm border-b border-transparent py-4 sm:py-5'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center justify-between" aria-label="Main Navigation">
            {/* Brand Logo */}
            <Link
              href="/"
              className="group inline-flex items-center min-h-[44px] px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-samne-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-samne-bg rounded-md"
              aria-label="Samne Homepage"
            >
              <SamneLogo size="md" className="transition-transform duration-200 group-hover:scale-[1.03]" />
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-1 bg-samne-card/70 border border-samne-border/60 rounded-full px-4 py-1.5 shadow-card">
              {NAV_LINKS.map((link) => {
                const active = isLinkActive(link.href);
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'relative inline-flex items-center min-h-[44px] px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-samne-yellow',
                      active
                        ? 'text-samne-yellow font-semibold'
                        : 'text-samne-muted hover:text-samne-white hover:bg-samne-dark/50'
                    )}
                  >
                    {link.name}
                    {active && (
                      <motion.span
                        layoutId="activeNavIndicator"
                        className="absolute inset-0 bg-samne-yellowLight rounded-full border border-samne-yellow/30 -z-10"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0.01 }
                            : { type: 'spring', stiffness: 380, damping: 30 }
                        }
                      />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Right Action CTA & Mobile Trigger */}
            <div className="flex items-center gap-3">
              {/* Primary B2B Action Button */}
              <div className="hidden sm:block">
                <Button
                  href="/contact"
                  variant="primary"
                  size="md"
                  iconRight={<ArrowUpRight className="w-4 h-4 text-samne-bg" />}
                >
                  Start a Pilot
                </Button>
              </div>

              {/* Mobile Hamburger Toggle */}
              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setIsDrawerOpen(!isDrawerOpen)}
                className="lg:hidden w-11 h-11 inline-flex items-center justify-center rounded-md border border-samne-border bg-samne-dark text-samne-white hover:text-samne-yellow hover:border-samne-yellow/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-samne-yellow"
                aria-expanded={isDrawerOpen}
                aria-controls="mobile-navigation-drawer"
                aria-label={isDrawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              >
                {isDrawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Slide-Over Navigation Drawer */}
      <AnimatePresence>
        {isDrawerOpen && (
          <div className="fixed inset-0 z-50 lg:hidden" id="mobile-navigation-drawer" role="dialog" aria-modal="true">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeDrawer}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm"
              aria-hidden="true"
            />

            {/* Drawer Container */}
            <motion.div
              ref={drawerRef}
              initial={shouldReduceMotion ? { x: 0 } : { x: '100%' }}
              animate={{ x: 0 }}
              exit={shouldReduceMotion ? { x: 0 } : { x: '100%' }}
              transition={
                shouldReduceMotion
                  ? { duration: 0.01 }
                  : { type: 'spring', damping: 28, stiffness: 300 }
              }
              className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-samne-bg border-l border-samne-border p-6 flex flex-col justify-between overflow-y-auto shadow-2xl"
            >
              {/* Drawer Header */}
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-samne-border">
                  <Link href="/" onClick={closeDrawer} className="inline-flex items-center min-h-[44px]">
                    <SamneLogo size="sm" />
                  </Link>

                  <button
                    type="button"
                    onClick={closeDrawer}
                    className="w-11 h-11 inline-flex items-center justify-center rounded-md border border-samne-border bg-samne-dark text-samne-muted hover:text-samne-white hover:border-samne-yellow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-samne-yellow"
                    aria-label="Close menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Navigation Links */}
                <div className="py-6 space-y-2">
                  {NAV_LINKS.map((link) => {
                    const active = isLinkActive(link.href);
                    return (
                      <Link
                        key={link.name}
                        href={link.href}
                        onClick={closeDrawer}
                        aria-current={active ? 'page' : undefined}
                        className={cn(
                          'flex items-center justify-between min-h-[44px] px-4 py-3 rounded-lg text-base font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-samne-yellow',
                          active
                            ? 'bg-samne-yellowLight text-samne-yellow border border-samne-yellow/30'
                            : 'text-samne-offwhite hover:bg-samne-card hover:text-samne-yellow'
                        )}
                      >
                        <span>{link.name}</span>
                        {active && <span className="w-2 h-2 rounded-full bg-samne-yellow" />}
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Drawer Bottom Actions & Direct Contacts */}
              <div className="pt-6 border-t border-samne-border space-y-4">
                <Button href="/contact" variant="primary" fullWidth onClick={closeDrawer}>
                  Plan a Pilot Campaign
                </Button>

                <div className="p-4 rounded-xl bg-samne-card border border-samne-border space-y-2.5 text-xs text-samne-muted">
                  <div className="flex items-center justify-between font-semibold text-samne-offwhite">
                    <span>Coverage</span>
                    <span className="text-samne-yellow">Mumbai Western Suburbs</span>
                  </div>
                  <p className="text-[11px] leading-relaxed">
                    50 & 100 in-auto illuminated frames with geotagged photo verification.
                  </p>
                  <div className="pt-2 border-t border-samne-border/60 flex flex-col gap-1.5 font-medium">
                    <a
                      href={`mailto:${SITE_CONFIG.contactEmail}`}
                      className="text-samne-offwhite hover:text-samne-yellow transition-colors truncate inline-flex items-center min-h-[44px]"
                    >
                      {SITE_CONFIG.contactEmail}
                    </a>
                    <a
                      href={`mailto:${SITE_CONFIG.teamEmail}`}
                      className="text-samne-offwhite hover:text-samne-yellow transition-colors truncate inline-flex items-center min-h-[44px]"
                    >
                      {SITE_CONFIG.teamEmail}
                    </a>
                    <a
                      href={`tel:+${SITE_CONFIG.whatsappNumber}`}
                      className="text-samne-offwhite hover:text-samne-yellow transition-colors inline-flex items-center min-h-[44px]"
                    >
                      {SITE_CONFIG.phone}
                    </a>
                    <a
                      href={SITE_CONFIG.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-samne-yellow hover:underline min-h-[44px]"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

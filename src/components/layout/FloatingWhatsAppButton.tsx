'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { SITE_CONFIG } from '@/lib/constants';

export function FloatingWhatsAppButton() {
  const pathname = usePathname();

  // Keep /login portal controls completely unobstructed on mobile viewports
  if (pathname === '/login') {
    return null;
  }

  return (
    <a
      href={SITE_CONFIG.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with Samne on WhatsApp (${SITE_CONFIG.phone})`}
      title={`WhatsApp Samne (${SITE_CONFIG.phone})`}
      className="fixed bottom-5 right-5 z-30 inline-flex items-center justify-center w-14 h-14 min-w-[44px] min-h-[44px] rounded-full bg-[#3D7A58] hover:bg-[#34694B] text-white shadow-card hover:scale-105 transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-samne-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-samne-bg"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        className="w-8 h-8"
        aria-hidden="true"
        fill="currentColor"
      >
        <path d="M16.002 3C8.832 3 3 8.832 3 16c0 2.487.705 4.89 2.04 6.97L3.65 28.35l5.53-1.45A12.92 12.92 0 0 0 16.002 29C23.17 29 29 23.168 29 16S23.17 3 16.002 3Zm0 23.5c-2.165 0-4.274-.62-6.098-1.792l-.437-.28-3.283.86.876-3.2-.285-.452A10.45 10.45 0 0 1 5.5 16c0-5.79 4.711-10.5 10.502-10.5S26.5 10.21 26.5 16s-4.71 10.5-10.498 10.5Zm5.76-7.86c-.316-.158-1.87-.923-2.16-1.028-.29-.106-.5-.158-.711.158-.21.316-.816 1.028-1 1.24-.184.21-.368.237-.684.08-.316-.158-1.334-.492-2.54-1.568-.938-.837-1.572-1.87-1.756-2.186-.184-.316-.02-.487.138-.644.142-.142.316-.369.474-.553.158-.184.21-.316.316-.527.105-.21.053-.395-.026-.553-.08-.158-.711-1.714-.975-2.346-.256-.616-.517-.533-.711-.542l-.605-.01c-.21 0-.553.079-.842.395-.29.316-1.106 1.08-1.106 2.635 0 1.554 1.132 3.056 1.29 3.267.158.21 2.228 3.402 5.398 4.77.754.326 1.342.52 1.801.666.757.24 1.446.206 1.99.125.607-.09 1.87-.764 2.133-1.503.263-.738.263-1.37.184-1.502-.08-.132-.29-.21-.606-.369Z" />
      </svg>
    </a>
  );
}

"use client";

import { useState, useEffect } from "react";
import { TextSearch } from 'lucide-react';
import Link from 'next/link';
import SearchSidebar from "./SearchSidebar";
import { ContactModal } from "./ContactModal";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const threshold = 8;
      setIsScrolled(window.scrollY > threshold);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        id="header"
        className={`fixed top-0 left-0 right-0 z-50 transition-[width,margin,padding,transform,background-color,border-radius] duration-700 ease-in-out ${isScrolled
          ? "w-[92%] bg-[#D4A017]/70 text-gray-900 mt-6 px-10 py-6 shadow-[0px_4px_24px_6px_rgba(212,160,23,0.6)] rounded-2xl border-[#D4A017]/60 mx-auto backdrop-blur-md"
          : "w-full backdrop-blur-xs text-gray-900 py-8 px-20 bg-transparent"
        }`}
      >
        <div className="flex justify-between items-center">
          <Link href='/' className="cursor-pointer flex items-center">
            <img src="/HealthWealthnobackground.PNG" alt="HealthWealth" className="h-36 md:h-40 w-auto object-contain" />
          </Link>

          <nav className={`${isScrolled ? "text-gray-200 dark:text-gray-300" : "text-gray-700 dark:text-gray-200"}`}>
            <ul className="flex space-x-10 items-center transition-all duration-200">

              <li>
                <Link
                  href="/#team"
                  className={`inline-block font-semibold text-xl md:text-2xl cursor-pointer px-3 py-1 rounded-md border-2 border-transparent transition-all duration-300
                    ${isScrolled ? "text-[#325e43]" : "text-[#c7a655]"}
                    hover:border-[#c7a655]`}
                >
                  About Us
                </Link>
              </li>

              <li>
                <Link
                  href="/donate"
                  className={`inline-block font-semibold text-xl md:text-2xl cursor-pointer px-3 py-1 rounded-md border-2 border-transparent transition-all duration-300
                    ${isScrolled ? "text-[#325e43]" : "text-[#c7a655]"}
                    hover:border-[#c7a655]`}
                >
                  Donate
                </Link>
              </li>

              <li>
                <Link
                  href="/join"
                  className={`inline-block font-semibold text-xl md:text-2xl cursor-pointer px-3 py-1 rounded-md border-2 border-transparent transition-all duration-300
                    ${isScrolled ? "text-[#325e43]" : "text-[#c7a655]"}
                    hover:border-[#c7a655]`}
                >
                  Join Us
                </Link>
              </li>

              <li>
                <ContactModal isScrolled={isScrolled} open={contactOpen} onOpenChange={setContactOpen} />
              </li>

              <li>
                <TextSearch
                  onClick={() => setIsSidebarOpen(true)}
                  size={24}
                  className={`cursor-pointer hover:scale-[1.15] transition-all duration-300 hover:text-[#c7a655]
                    ${isScrolled ? "text-[#325e43]" : "text-[#c7a655]"}`}
                />
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <SearchSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        onOpenContact={() => setContactOpen(true)}
      />
    </>
  );
}

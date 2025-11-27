import React, { useState, useEffect } from "react";

const Navbar = () => {
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY) {
        // Scrolling down
        setShowNavbar(false);
      } else {
        // Scrolling up
        setShowNavbar(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <nav
      className={`fixed w-full top-0 left-0 z-50 transition-transform duration-300 ${
        showNavbar ? "translate-y-0" : "-translate-y-full"
      }  bg-indigo-900 flex items-center justify-between px-8 py-4`}
    >
      <div className="text-white font-bold text-xl">Pankaj</div>
      <ul className="flex space-x-8">
        <li><a href="#" className="text-white hover:text-green-400 transition">Home</a></li>
        <li><a href="#" className="text-white hover:text-green-400 transition">Education</a></li>
        <li><a href="#" className="text-white hover:text-green-400 transition">Experience</a></li>
        <li><a href="#" className="text-white hover:text-green-400 transition">Contact</a></li>
      </ul>
      
    </nav>
  );
};

export default Navbar;
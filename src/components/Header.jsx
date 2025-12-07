import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiPhone, FiMenu, FiX } from "react-icons/fi";

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const linkClass = (path) =>
    location.pathname === path
      ? "text-black underline underline-offset-4"
      : "text-gray-500 hover:text-black duration-200";

  return (
    <header className="w-full bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="Logo" className="w-10 h-10" />
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-10 text-lg">
          <Link to="/" className={linkClass("/")}>Home</Link>
          <Link to="/service" className={linkClass("/service")}>Services</Link>
          <Link to="/products" className={linkClass("/products")}>Products</Link>
          <Link to="/about" className={linkClass("/about")}>About</Link>
          <Link to="/contact" className={linkClass("/contact")}>Contact</Link>
        </nav>

        {/* Desktop Right Side */}
        <div className="hidden md:flex items-center gap-6">
          <a
            href="tel:+919876543210"
            className="flex items-center gap-2 font-semibold text-black hover:text-gray-600 transition-all"
          >
            <FiPhone className="text-lg" />
            +91 98765 43210
          </a>

          <button className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-all">
            Request a demo
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className={`md:hidden text-3xl transition-transform duration-300 ${open ? "rotate-90" : ""}`}
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 
        ${open ? "max-h-screen opacity-100" : "max-h-0 opacity-0"}
        `}
      >
        <div className="px-4 py-4 space-y-4 bg-white/80 backdrop-blur-md shadow animate-slideDown">

          <Link to="/" onClick={() => setOpen(false)} className={`block ${linkClass("/")}`}>
            Home
          </Link>

          <Link to="/service" onClick={() => setOpen(false)} className={`block ${linkClass("/service")}`}>
            Services
          </Link>

          <Link to="/products" onClick={() => setOpen(false)} className={`block ${linkClass("/products")}`}>
            Products
          </Link>

          <Link to="/about" onClick={() => setOpen(false)} className={`block ${linkClass("/about")}`}>
            About
          </Link>

          <Link to="/contact" onClick={() => setOpen(false)} className={`block ${linkClass("/contact")}`}>
            Contact
          </Link>

          <hr className="my-2" />

          <div className="flex flex-col gap-4">
            <a
              href="tel:+919876543210"
              className="flex items-center gap-2 text-black font-semibold"
            >
              <FiPhone className="text-lg" />
              +91 98765 43210
            </a>

            <button className="bg-black text-white w-full py-2 rounded-lg hover:bg-gray-700 transition-all">
              Request a demo
            </button>
          </div>

        </div>
      </div>
    </header>
  );
}

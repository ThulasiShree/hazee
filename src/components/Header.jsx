import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FiPhone } from "react-icons/fi";

export default function Header() {
    const location = useLocation();

    // ⭐ Function to return active / normal class
    const linkClass = (path) =>
        location.pathname === path
            ? "text-black underline underline-offset-4 transition-all duration-200"
            : "text-gray-400 hover:text-black hover:underline-offset-4 transition-all duration-200";

    return (
        <header className="w-full bg-white shadow-md">
            <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">

                {/* Logo */}
                <div className="flex items-center gap-3">
                    <img src="/logo.png" alt="Logo" className="w-10 h-10" />
                </div>

                {/* Navigation */}
                <nav className="flex items-center ml-50 gap-10 font-normal">
                    <Link to="/" className={linkClass("/")}>Home</Link>
                    <Link to="/service" className={linkClass("/service")}>Services</Link>
                    <Link to="/products" className={linkClass("/products")}>Products</Link>
                    <Link to="/about" className={linkClass("/about")}>About</Link>
                    <Link to="/contact" className={linkClass("/contact")}>Contact</Link>
                </nav>

                {/* Right side */}
                <div className="flex items-center gap-6">
                    <a
                        href="tel:+919876543210"
                        className="flex items-center gap-2 text-black font-semibold 
             transition-all duration-300 hover:text-gray-600 hover:gap-3"
                    >
                        <FiPhone className="text-lg transition-transform duration-300 group-hover:scale-110" />
                        +91 98765 43210
                    </a>


                    <button className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-500">
                        Request a demo
                    </button>
                </div>

            </div>
        </header>
    );
}

import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "./assets/header_frame.png";
import user from "./assets/user_signin.png";
import Cart from "./Cart";

function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [cartOpen, setCartOpen] = useState(false);

    const navItems = [
        { name: "VIEW SHOP", path: "/shop" },
        { name: "HOT DEALS", path: "/hot-deals" },
        { name: "EID COLLECTION", path: "/eid-collection" },
        { name: "BOISHAKHI COLLECTION", path: "/boishakhi-collection" },
    ];

    return (
        <header className="w-full !relative top-0 left-0 z-50 bg-white shadow-md border-b border-gray-200">
            {/* Mobile Top Bar */}
            <div className={`flex items-center justify-between px-4 py-3 md:hidden ${menuOpen ? "hidden" : "flex"}`}>
                {/* Hamburger */}
                <button onClick={() => setMenuOpen(true)} className="focus:outline-none !bg-transparent">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h6M4 18h16" />
                    </svg>
                </button>

                {/* Logo */}
                <div className="flex-1 flex justify-center">
                    <Link to="/">
                        <img src={logo} alt="Beaded Logo" className="h-10 object-contain" />
                    </Link>
                </div>

                {/* Cart (mobile) */}
                <button onClick={() => setCartOpen(true)} className="focus:outline-none !bg-transparent">
                    <svg width="24" height="24" fill="none" stroke="#222" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="9" cy="21" r="1" />
                        <circle cx="20" cy="21" r="1" />
                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61l1.38-7.39H6" />
                    </svg>
                </button>
            </div>

            {/* Desktop Logo */}
            <div className="hidden md:flex justify-center py-4">
                <Link to="/">
                    <img src={logo} alt="Beaded Logo" className="h-12 object-contain" />
                </Link>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
                {/* Left Links */}
                <ul className="flex items-center gap-6 list-none">
                    {navItems.map((item) => (
                        <li key={item.name}>
                            <Link to={item.path} className="nav-link">
                                {item.name}
                            </Link>
                        </li>
                    ))}
                </ul>

                {/* Right Side */}
                <div className="flex items-center gap-6">
                    <Link to="/login" className="flex items-center gap-2 cursor-pointer">
                        <img src={user} alt="User" className="h-6 w-6 rounded-full" />
                        <span className="text-black text-base font-medium">Sign In</span>
                    </Link>

                    <button onClick={() => setCartOpen(true)} className="flex items-center gap-2 cursor-pointer focus:outline-none !bg-transparent">
                        <svg width="24" height="24" fill="none" stroke="#222" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="9" cy="21" r="1" />
                            <circle cx="20" cy="21" r="1" />
                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61l1.38-7.39H6" />
                        </svg>
                        <span className="text-black text-base font-medium">Cart</span>
                    </button>
                </div>
            </div>

            {/* Mobile Full-Width Menu */}
            <div
                className={`md:hidden fixed top-0 left-0 w-full h-full bg-white z-50 transform transition-transform duration-300 ${menuOpen ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                {/* Header inside menu */}
                <div className="flex justify-between items-center px-6 py-4 border-b border-gray-200">
                    <Link to="/" onClick={() => setMenuOpen(false)}>
                        <img src={logo} alt="Beaded Logo" className="h-10 object-contain" />
                    </Link>

                    <button onClick={() => setMenuOpen(false)} className="focus:outline-none !bg-transparent">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Nav Items */}
                <ul className="flex !flex-col gap-6 px-6 py-6 !ml-6">
                    {navItems.map((item) => (
                        <li key={item.name}>
                            <Link to={item.path} onClick={() => setMenuOpen(false)} className="nav-link block text-lg uppercase">
                                {item.name}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Cart panel (component) */}
            <Cart open={cartOpen} onClose={() => setCartOpen(false)} />
        </header>
    );
}

export default Header;

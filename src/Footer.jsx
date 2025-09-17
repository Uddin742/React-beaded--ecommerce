import React from "react";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import logo from "./assets/footer_img.png"; // optional mobile logo

function Footer() {
    return (
        <footer className="bg-black text-white font-jost !mt-auto">
            {/* Desktop / Larger screens */}
            <div className="hidden md:flex items-center justify-between max-w-7xl mx-auto px-6 py-6">
                {/* Left */}
                <div className="flex items-center gap-3">
                    <span>Follow us on</span>
                    <a href="#" className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-black hover:opacity-80 transition">
                        <FaFacebookF />
                    </a>
                    <a href="#" className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-black hover:opacity-80 transition">
                        <FaInstagram />
                    </a>
                </div>

                {/* Center */}
                <div className="text-center text-sm">
                    @All rights reserved by{" "}
                    <span className="text-[#509B70]">beadedbangladesh</span>
                </div>

                {/* Right */}
                <div className="text-right text-sm">
                    Made with love by <span className="text-[#509B70]">Antopolis</span>
                </div>
            </div>

            {/* Mobile / Small screens */}
            <div className="md:hidden flex flex-col items-center gap-4 px-6 py-6 text-center">
                {/* Logo */}
                <img src={logo} alt="Beaded Logo" className="h-12 object-contain mb-2 invert brightness-0" />

                {/* Social Icons */}
                <div className="flex items-center gap-3">
                    <a href="#" className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-black hover:opacity-80 transition">
                        <FaFacebookF />
                    </a>
                    <a href="#" className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-black hover:opacity-80 transition">
                        <FaInstagram />
                    </a>
                </div>

                {/* Center Text */}
                <div className="text-sm">
                    @All rights reserved by{" "}
                    <span className="text-[#509B70]">beadedbangladesh</span>
                </div>

                {/* Left Text */}
                <div className="text-sm">
                    Made with love by <span className="text-[#509B70]">Antopolis</span>
                </div>
            </div>
        </footer>
    );
}

export default Footer;

import React, { useState } from "react";
import aboutImg from "./assets/about.png";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const slides = [
    {
        text: "Luxury bead accessories, handcrafted with beads from around the world! Our selection of fine jewelry features timeless designs in a variety of styles, all created with the highest quality materials.",
        author: "Ava Nichols",
        img: aboutImg,
    },
    {
        text: "Each piece is carefully designed to reflect beauty, elegance, and strength. We work with artisans globally to bring you a collection that connects tradition with modern style.",
        author: "James Carter",
        img: aboutImg,
    },
    {
        text: "From everyday essentials to statement pieces, our jewelry is more than an accessory — it’s a story. Crafted with passion, made to last, and designed to inspire confidence.",
        author: "Sophia Lee",
        img: aboutImg,
    },
];

function About() {
    const [current, setCurrent] = useState(0);

    const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
    const prevSlide = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

    return (
        <section className="w-full bg-[#509B70] text-white py-16 px-6 overflow-hidden">
            <div
                className="flex transition-transform duration-700 ease-in-out"
                style={{
                    transform: `translateX(-${current * 100}vw)`,
                    width: `${slides.length * 100}vw`,
                }}
            >
                {slides.map((slide, index) => (
                    <div
                        key={index}
                        className="w-screen flex-shrink-0 grid grid-cols-1 lg:grid-cols-2 items-center gap-12 px-6"
                    >
                        {/* Left Content */}
                        <div className="flex flex-col justify-center max-w-xl pl-6 lg:pl-16 order-1 lg:order-1">
                            <div className="text-[100px] leading-none text-white mb-4">“</div>
                            <p className="font-jost font-medium text-[23px] leading-[37px] text-white mb-6">
                                {slide.text}
                            </p>
                            <p className="font-jost font-normal text-[20px] leading-[100%] mb-8">
                                - {slide.author}
                            </p>
                            {/* Arrows: hidden on mobile in left container */}
                            <div className="hidden lg:flex items-center gap-4">
                                <button
                                    onClick={prevSlide}
                                    className="w-10 h-10 flex items-center justify-center !rounded-full !border !border-white bg-transparent hover:!bg-white hover:text-[#509B70] transition"
                                >
                                    <FaArrowLeft size={18} />
                                </button>
                                <button
                                    onClick={nextSlide}
                                    className="w-10 h-10 flex items-center justify-center !rounded-full !border !border-white bg-transparent hover:!bg-white hover:text-[#509B70] transition"
                                >
                                    <FaArrowRight size={18} />
                                </button>
                            </div>
                        </div>

                        {/* Right Image */}
                        <div className="flex flex-col justify-center items-center lg:justify-end lg:items-end pr-6 lg:pr-25 order-2 lg:order-2">
                            <img
                                src={slide.img}
                                alt="About"
                                className="w-full max-w-[600px] h-auto object-cover rounded-xl shadow-lg mb-4 lg:mb-0"
                            />
                            {/* Arrows: only visible on mobile below image */}
                            <div className="flex lg:hidden items-center gap-4">
                                <button
                                    onClick={prevSlide}
                                    className="w-10 h-10 flex items-center justify-center !rounded-full !border !border-white bg-transparent hover:!bg-white hover:text-[#509B70] transition"
                                >
                                    <FaArrowLeft size={18} />
                                </button>
                                <button
                                    onClick={nextSlide}
                                    className="w-10 h-10 flex items-center justify-center !rounded-full !border !border-white bg-transparent hover:!bg-white hover:text-[#509B70] transition"
                                >
                                    <FaArrowRight size={18} />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default About;

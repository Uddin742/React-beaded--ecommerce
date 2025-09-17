import React, { useState } from "react";
import { FaHeart, FaShoppingCart } from "react-icons/fa";

import Braceimg1 from "./assets/brace1.jpg";
import Braceimg2 from "./assets/brace2.jpg";
import Braceimg3 from "./assets/brace3.jpg";
import Braceimg4 from "./assets/brace4.jpg";

const products = [
    { id: 1, img: Braceimg1, text1: "Bracelet", text2: "Bright Barbie Bracelet", text3: "৳499" },
    { id: 2, img: Braceimg2, text1: "Bracelet", text2: "Bright Barbie Bracelet", text3: "৳499" },
    { id: 3, img: Braceimg3, text1: "Bracelet", text2: "Bright Barbie Bracelet", text3: "৳499" },
    { id: 4, img: Braceimg4, text1: "Bracelet", text2: "Bright Barbie Bracelet", text3: "৳499" },
    { id: 5, img: Braceimg4, text1: "Bracelet", text2: "Bright Barbie Bracelet", text3: "৳499" },
];

export default function FeatProd() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const slidesToShow = 4; // adjust for desktop view
    const totalSlides = products.length;

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
    };

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
    };

    const goToSlide = (index) => {
        setCurrentIndex(index);
    };

    // Generate visible slides with looping
    const visibleSlides = [];
    for (let i = 0; i < slidesToShow; i++) {
        visibleSlides.push(products[(currentIndex + i) % totalSlides]);
    }

    return (
        <section className="w-full py-12 px-4">
            <h2 className="text-center font-jost text-[48px] font-normal uppercase mb-8">
                Featured Products
            </h2>

            <div className="flex flex-col items-center">
                {/* Carousel */}
                <div className="flex overflow-hidden w-full max-w-[1300px]">
                    {visibleSlides.map((product, idx) => (
                        <div key={idx} className="flex-shrink-0 w-[300px] h-[400px] mx-2 transition-transform duration-500">
                            <div className="relative w-full h-[300px] overflow-hidden group">
                                <img src={product.img} alt={product.text2} className="w-full h-full object-cover" />
                                <div className="absolute bottom-0 left-0 w-full h-1/4 bg-white/90 flex justify-center items-center gap-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-10">
                                    <button className="w-10 h-10 flex items-center justify-center rounded-full !border border-black bg-transparent text-black hover:!bg-black hover:text-white transition z-30">
                                        <FaHeart className="w-5 h-5" />
                                    </button>
                                    <button className="w-10 h-10 flex items-center justify-center rounded-full !border border-black bg-transparent text-black hover:!bg-black hover:text-white transition">
                                        <FaShoppingCart className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                            <div className="flex flex-col items-center mt-2">
                                <p className="text-[#6D6D6D]">{product.text1}</p>
                                <p className="text-[#1E1E1E]">{product.text2}</p>
                                <p className="text-[#00b5A5]">{product.text3}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Pagination + Arrows */}
                <div className="flex justify-center items-center gap-4 mt-6">
                    <button
                        onClick={prevSlide}
                        className="w-10 h-10 flex items-center justify-center !rounded-full !border border-[#1E1E1E] bg-transparent text-xl hover:bg-[#f5f5f5] transition"
                    >
                        &#8592;
                    </button>

                    <div className="flex justify-center items-center gap-2">
                        {products.map((_, idx) => (
                            <div
                                key={idx}
                                onClick={() => goToSlide(idx)}
                                className={`h-2 rounded-full cursor-pointer transition-all ${idx === currentIndex ? "w-10 bg-[#00b5A5]" : "w-5 bg-[#6D6D6D] opacity-40"
                                    }`}
                            ></div>
                        ))}
                    </div>

                    <button
                        onClick={nextSlide}
                        className="w-10 h-10 flex items-center justify-center !rounded-full !border border-[#1E1E1E] bg-transparent text-xl hover:bg-[#f5f5f5] transition"
                    >
                        &#8594;
                    </button>
                </div>
            </div>
        </section>
    );
}

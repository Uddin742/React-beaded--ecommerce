
import React from "react";
import { FaHeart, FaShoppingCart, FaEye } from "react-icons/fa";

import Braceimg1 from "./assets/brace1.jpg";
import Braceimg2 from "./assets/brace2.jpg";
import Braceimg3 from "./assets/brace3.jpg";
import Braceimg4 from "./assets/brace4.jpg";

const products = [
    { id: 1, img: Braceimg1, text1: "Bracelet", text2: "Bright Barbie Bracelet", text3: "৳499" },
    { id: 2, img: Braceimg2, text1: "Bracelet", text2: "Elegant Gold Bracelet", text3: "৳899" },
    { id: 3, img: Braceimg3, text1: "Bracelet", text2: "Classic Silver Bracelet", text3: "৳699" },
    { id: 4, img: Braceimg4, text1: "Bracelet", text2: "Diamond Cut Bracelet", text3: "৳1299" },
    { id: 5, img: Braceimg1, text1: "Bracelet", text2: "Minimalist Bracelet", text3: "৳399" },
    { id: 6, img: Braceimg2, text1: "Bracelet", text2: "Pearl Charm Bracelet", text3: "৳599" },
];

export default function Wishlist() {
    return (
        <section className="w-full py-12 px-4">
            <h2 className="text-center font-jost text-[48px] font-normal uppercase mb-8">
                My Wishlist
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-[1300px] mx-auto">
                {products.map((product) => (
                    <div key={product.id} className="w-full h-[400px] flex flex-col items-center">
                        {/* Image with hover icons */}
                        <div className="relative w-full h-[300px] overflow-hidden group">
                            <img src={product.img} alt={product.text2} className="w-full h-full object-cover" />
                            <div className="absolute bottom-0 left-0 w-full h-1/4 bg-white/90 flex justify-center items-center gap-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-10">
                                {/* Icons */}
                                <button className="w-10 h-10 flex items-center justify-center rounded-full border border-black bg-transparent text-black hover:!bg-black hover:text-white transition">
                                    <FaHeart className="w-5 h-5" />
                                </button>
                                <button className="w-10 h-10 flex items-center justify-center rounded-full border border-black bg-transparent text-black hover:!bg-black hover:text-white transition">
                                    <FaShoppingCart className="w-5 h-5" />
                                </button>
                                <button className="w-10 h-10 flex items-center justify-center rounded-full border border-black bg-transparent text-black hover:!bg-black hover:text-white transition">
                                    <FaEye className="w-5 h-5" />
                                </button>
                            </div>
                        </div>

                        {/* Text */}
                        <div className="flex flex-col items-center mt-2">
                            <p className="text-[#6D6D6D]">{product.text1}</p>
                            <p className="text-[#1E1E1E]">{product.text2}</p>
                            <p className="text-[#00b5A5]">{product.text3}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

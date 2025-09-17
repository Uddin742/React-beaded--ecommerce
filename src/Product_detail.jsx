import React, { useState, useEffect } from "react";
import { FaHeart } from "react-icons/fa";
import { useLocation, useNavigate } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const Product_detail = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const product = location.state?.product;

    useEffect(() => {
        if (!product) {
            navigate("/shop");
        }
    }, [product, navigate]);

    if (!product) return null;

    const [mainImage, setMainImage] = useState(product.img);

    const thumbnails = [
        { src: product.img, overlay: "none" },
        { src: product.img, overlay: "bg-white/20" },
        { src: product.img, overlay: "bg-white/60" },
    ];

    return (
        <div className="flex flex-col md:flex-row p-6 gap-6 bg-gray-50 justify-center items-start !mb-31.5">

            {/* Left Side - Images */}
            <div className="flex gap-4 flex-none w-full md:w-auto">
                {/* --- Mobile View: Carousel --- */}
                <div className="block md:hidden w-full">
                    <Swiper
                        modules={[Pagination]}
                        pagination={{ clickable: true }}
                        spaceBetween={10}
                        slidesPerView={1}
                        className="w-full h-[300px]"
                    >
                        {thumbnails.map((thumb, idx) => (
                            <SwiperSlide key={idx}>
                                <img
                                    src={thumb.src}
                                    alt={`slide-${idx}`}
                                    className="w-full h-full object-cover rounded-md border"
                                />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>

                {/* --- Desktop View: Thumbnails + Main Image --- */}
                <div className="hidden md:flex gap-4">
                    {/* Thumbnails Column */}
                    <div className="flex flex-col gap-2 w-16">
                        {thumbnails.map((thumb, idx) => (
                            <div
                                key={idx}
                                className="w-16 h-16 cursor-pointer relative border rounded-md overflow-hidden"
                                onClick={() => setMainImage(thumb.src)}
                            >
                                <img
                                    src={thumb.src}
                                    alt={`thumbnail-${idx}`}
                                    className="w-full h-full object-cover"
                                />
                                {thumb.overlay !== "none" && (
                                    <div className={`absolute inset-0 ${thumb.overlay}`}></div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Main Image */}
                    <div className="w-[300px] h-[300px] md:w-[400px] md:h-[400px] overflow-hidden rounded-md border">
                        <img
                            src={mainImage}
                            alt={product.text2}
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
            </div>

            {/* Right Side - Details */}
            <div className="md:w-1/2 flex flex-col bg-white p-6 rounded-lg shadow-md">
                <div className="flex flex-col gap-2">
                    <p className="text-[#6D6D6D]">{product.text1}</p>
                    <h1 className="text-2xl font-bold text-[#1E1E1E]">{product.text2}</h1>
                    <p className="text-[#00b5A5] text-xl">{product.text3}</p>
                </div>

                <hr className="border-gray-300 my-2" />

                <p className="text-gray-700">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>

                <hr className="border-gray-300 my-2" />

                {/* Heart and Button stacked vertically */}
                <div className="flex flex-col items-start gap-2 mt-2">
                    <FaHeart className="text-gray-400 hover:text-black cursor-pointer transition" size={24} />
                    <button className="text-black px-6 py-3 !border !border-black rounded-lg hover:!bg-black hover:text-white transition">
                        ADD TO CART
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Product_detail;

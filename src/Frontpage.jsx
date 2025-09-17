import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import frontImage from "./assets/front_page.jpg"; // replace with your image path
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

function Frontpage() {
    const slides = [
        {
            img: frontImage,
            title: "ARTS AND CRAFTS STORE",
            text: "Luxury bead accessories, handcrafted with beads from around the world! Our selection of fine jewelry features timeless designs in a variety of styles, all created with the highest quality materials.",
        },
        {
            img: frontImage,
            title: "HANDMADE COLLECTION",
            text: "Discover timeless handmade pieces crafted with love and attention to detail. Perfect gifts for every occasion.",
        },
        {
            img: frontImage,
            title: "UNIQUE DESIGNS",
            text: "Explore exclusive, one-of-a-kind designs that combine modern creativity with traditional artistry.",
        },
    ];

    return (
        <div className="w-full max-h-[800px] overflow-hidden relative">
            <Swiper
                modules={[Navigation, Autoplay]}
                navigation={{
                    nextEl: ".swiper-button-next-custom",
                    prevEl: ".swiper-button-prev-custom",
                }}
                //autoplay={{ delay: 4000, disableOnInteraction: false }}
                loop={true}
                className="w-full h-full"
            >
                {slides.map((slide, index) => (
                    <SwiperSlide key={index}>
                        {/* Image */}
                        <img
                            src={slide.img}
                            alt={slide.title}
                            className="w-full h-[600px] max-h-[600px] object-cover object-bottom sm:object-[50%_80%] md:object-[50%_60%] lg:object-bottom transition-all duration-500"
                        />

                        {/* Dark overlay */}
                        <div className="absolute top-0 left-0 w-full h-full bg-black/40"></div>

                        {/* Centered Text */}
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center !w-[60%] max-sm:!w-[95%] !px-2 max-sm:!px-0">
                            <h1 className="text-white font-jost font-medium text-[64px] leading-[100%] uppercase mb-4 max-sm:!text-[42px] max-sm:!leading-[50px]">
                                {slide.title}
                            </h1>
                            <p className="text-white font-jost font-normal text-[20px] leading-[100%] capitalize mb-6 max-sm:!text-[18px] max-sm:!leading-[26px]">
                                {slide.text}
                            </p>

                            {/* Button */}
                            <button className="!border-2 !border-white !text-white !bg-transparent px-6 py-3 uppercase font-jost font-medium hover:!bg-[#509B70]  transition">
                                Shop Now
                            </button>
                        </div>
                    </SwiperSlide>
                ))}

                {/* Left & Right Arrows for desktop (absolute position) */}
                <div className="swiper-button-prev-custom absolute top-1/2 left-4 transform -translate-y-1/2 max-sm:hidden z-10">
                    <div className="w-12 h-12 border-2 text-white border-white rounded-full flex items-center justify-center cursor-pointer hover:bg-white hover:text-black transition">
                        <FaArrowLeft />
                    </div>
                </div>
                <div className="swiper-button-next-custom absolute top-1/2 right-4 transform -translate-y-1/2 max-sm:hidden z-10">
                    <div className="w-12 h-12 border-2 text-white border-white rounded-full flex items-center justify-center cursor-pointer hover:bg-white hover:text-black transition">
                        <FaArrowRight />
                    </div>
                </div>

                {/* Mobile Arrows inside container */}
                <div className="hidden max-sm:flex justify-center space-x-4 mt-6 absolute bottom-6 left-1/2 -translate-x-1/2 z-10">
                    <div className="swiper-button-prev-custom w-12 h-12 border-2 border-white rounded-full flex items-center justify-center cursor-pointer hover:bg-white hover:text-black transition">
                        <FaArrowLeft className="text-white" />
                    </div>
                    <div className="swiper-button-next-custom w-12 h-12 border-2 border-white rounded-full flex items-center justify-center cursor-pointer hover:bg-white hover:text-black transition">
                        <FaArrowRight className="text-white" />
                    </div>
                </div>
            </Swiper>
        </div>
    );
}

export default Frontpage;

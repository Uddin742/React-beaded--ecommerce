import React from "react";
import necklaceImg from "./assets/necklace.jpg"; // replace with your image
import braceletImg from "./assets/bracelets.jpg"; // replace
import earringImg from "./assets/earrings.jpg";   // replace
import menImg from "./assets/brace4.jpg";          // replace

function TopCat() {
    return (
        <section className="w-full py-14 px-4 bg-[#FAFAFA]">
            {/* Heading */}
            <h2 className="text-center font-jost font-normal text-[48px] leading-[100%] uppercase mb-4">
                TOP CATEGORIES
            </h2>

            {/* Subtext */}
            <p className="text-center font-jost font-normal text-[16px] leading-[100%] capitalize max-sm:hidden mb-10">
                Luxury bead accessories, handcrafted with beads from around the world!<br />
                Our selection of fine jewelry features timeless designs in a variety of<br />
                styles, all created with the highest quality materials.
            </p>

            {/* Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-[1600px] mx-auto">
                {[
                    { img: necklaceImg, label: "NECKLACES" },
                    { img: braceletImg, label: "BRACELETS" },
                    { img: earringImg, label: "EARRINGS" },
                    { img: menImg, label: "MEN'S ACCESSORIES" },
                ].map((item, index) => (
                    <div
                        key={index}
                        className="group relative w-[300px] h-[400px] mx-auto bg-cover bg-center overflow-hidden"
                        style={{ backgroundImage: `url(${item.img})` }}
                    >
                        {/* Dark overlay */}
                        <div className="absolute inset-0 bg-black/40 transition-all duration-300 group-hover:bg-black/50"></div>

                        {/* Text */}
                        <div className="absolute bottom-10 w-full text-center transition-all duration-300 group-hover:bottom-20">
                            <span className="text-white font-jost font-medium text-[24px] uppercase">
                                {item.label}
                            </span>
                        </div>

                        {/* Button - smooth slide up */}
                        <div className="absolute w-full flex justify-center bottom-[-60px] transition-all duration-500 ease-in-out group-hover:bottom-10">
                            <button className="!bg-white text-[#1E1E1E] font-jost font-medium text-sm px-6 py-2 shadow-md">
                                SHOP COLLECTION
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default TopCat;

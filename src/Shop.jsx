import Shop_items from "./Shop_items";
import { useState } from "react";
import { FaSlidersH } from "react-icons/fa";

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

function Shop() {
    const [activeTab, setActiveTab] = useState("collections");
    const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

    return (
        <div className="min-h-screen flex flex-col px-4 md:px-6 py-8">

            {/* Desktop Heading + Sort */}
            <div className="hidden md:flex justify-between items-center mb-6 max-w-[calc(100%-16rem)] ml-75">
                <div>
                    <h1 className="text-2xl font-bold">SHOP</h1>
                    <p className="text-gray-500">Showing {products.length} items</p>
                </div>
                <div>
                    <select className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400">
                        <option value="latest">Sort by: Latest</option>
                        <option value="low-high">Price: Low to High</option>
                        <option value="high-low">Price: High to Low</option>
                    </select>
                </div>
            </div>

            {/* Mobile Heading + Filter + Sort */}
            <div className="flex flex-col md:hidden mb-6 gap-2">
                <div>
                    <h1 className="text-2xl font-bold text-center">SHOP</h1>
                    <p className="text-gray-500 text-center">Showing {products.length} items</p>
                </div>
                <button
                    className="flex items-center px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                    onClick={() => setMobileFilterOpen(true)}
                >
                    <FaSlidersH className="mr-2" /> Filters
                </button>
                <select className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400">
                    <option value="latest">Sort by: Latest</option>
                    <option value="low-high">Price: Low to High</option>
                    <option value="high-low">Price: High to Low</option>
                </select>
            </div>

            {/* Main Content */}
            <div className="flex gap-6 ">
                {/* LEFT SIDE - FILTERS (Desktop) */}
                <div className="hidden md:block bg-white shadow-lg rounded-xl p-4 w-64 self-start mt-0">
                    <div className="flex justify-between items-center border-b pb-2 mb-4">
                        <h2 className="text-lg font-semibold">FILTERS</h2>
                        <FaSlidersH className="text-gray-600 text-xl" />
                    </div>

                    <input
                        type="text"
                        placeholder="Search..."
                        className="w-full px-3 py-2 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-green-400"
                    />

                    <div className="flex border-b mb-4">
                        <button
                            className={`flex-1 py-2 font-medium ${activeTab === "collections" ? "border-b-2 text-black" : "text-neutral-400"
                                }`}
                            onClick={() => setActiveTab("collections")}
                        >
                            Collections
                        </button>
                        <button
                            className={`flex-1 py-2 font-medium ${activeTab === "categories" ? "border-b-2 text-black" : "text-neutral-400"
                                }`}
                            onClick={() => setActiveTab("categories")}
                        >
                            Categories
                        </button>
                    </div>

                    {activeTab === "collections" ? (
                        <div className="space-y-2">
                            <label className="flex items-center cursor-pointer hover:text-green-600">
                                <input type="radio" name="collection" value="all" className="hidden peer" defaultChecked />
                                <span className="w-4 h-4 mr-2 rounded-full border-2 border-gray-400 peer-checked:border-green-600 peer-checked:bg-green-600"></span>
                                All Items
                            </label>

                            <label className="flex items-center cursor-pointer hover:text-green-600">
                                <input type="radio" name="collection" value="hot" className="hidden peer" />
                                <span className="w-4 h-4 mr-2 rounded-full border-2 border-gray-400 peer-checked:border-green-600 peer-checked:bg-green-600"></span>
                                Hot Deals
                            </label>

                            <label className="flex items-center cursor-pointer hover:text-green-600">
                                <input type="radio" name="collection" value="eid" className="hidden peer" />
                                <span className="w-4 h-4 mr-2 rounded-full border-2 border-gray-400 peer-checked:border-green-600 peer-checked:bg-green-600"></span>
                                Eid Collection
                            </label>

                            <label className="flex items-center cursor-pointer hover:text-green-600">
                                <input type="radio" name="collection" value="boishakhi" className="hidden peer" />
                                <span className="w-4 h-4 mr-2 rounded-full border-2 border-gray-400 peer-checked:border-green-600 peer-checked:bg-green-600"></span>
                                Boishakhi Collection
                            </label>
                        </div>

                    ) : (
                        <div className="space-y-2">
                            <label className="flex items-center cursor-pointer hover:text-green-600">
                                <input type="radio" name="collection" value="all" className="hidden peer" defaultChecked />
                                <span className="w-4 h-4 mr-2 rounded-full border-2 border-gray-400 peer-checked:border-green-600 peer-checked:bg-green-600"></span>
                                Clothing
                            </label>

                            <label className="flex items-center cursor-pointer hover:text-green-600">
                                <input type="radio" name="collection" value="hot" className="hidden peer" />
                                <span className="w-4 h-4 mr-2 rounded-full border-2 border-gray-400 peer-checked:border-green-600 peer-checked:bg-green-600"></span>
                                Jewelry
                            </label>

                            <label className="flex items-center cursor-pointer hover:text-green-600">
                                <input type="radio" name="collection" value="eid" className="hidden peer" />
                                <span className="w-4 h-4 mr-2 rounded-full border-2 border-gray-400 peer-checked:border-green-600 peer-checked:bg-green-600"></span>
                                Accessories
                            </label>


                        </div>

                    )}

                </div>

                {/* RIGHT SIDE - SHOP ITEMS */}
                <div className="flex-1 flex flex-col">
                    <Shop_items products={products} />
                </div>
            </div>

            {/* Mobile Filter Modal */}
            {mobileFilterOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
                    <div className="bg-white w-11/12 max-w-xs p-6 shadow-lg rounded-lg">
                        <div className="flex justify-between items-center border-b pb-2 mb-4">
                            <h2 className="text-lg font-semibold">FILTERS</h2>
                            <button
                                onClick={() => setMobileFilterOpen(false)}
                                className="text-gray-600 text-xl"
                            >
                                &times;
                            </button>
                        </div>

                        <input
                            type="text"
                            placeholder="Search..."
                            className="w-full px-3 py-2 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-green-400"
                        />

                        <div className="flex border-b mb-4">
                            <button
                                className={`flex-1 py-2 font-medium ${activeTab === "collections" ? "border-b-2 text-black" : "text-neutral-400"
                                    }`}
                                onClick={() => setActiveTab("collections")}
                            >
                                Collections
                            </button>
                            <button
                                className={`flex-1 py-2 font-medium ${activeTab === "categories" ? "border-b-2 text-black" : "text-neutral-400"
                                    }`}
                                onClick={() => setActiveTab("categories")}
                            >
                                Categories
                            </button>
                        </div>

                        {activeTab === "collections" ? (
                            <div className="space-y-2">
                                <label className="flex items-center cursor-pointer hover:text-green-600">
                                    <input type="radio" name="collection" className="mr-2" /> All Items
                                </label>
                                <label className="flex items-center cursor-pointer hover:text-green-600">
                                    <input type="radio" name="collection" className="mr-2" /> Hot Deals
                                </label>
                                <label className="flex items-center cursor-pointer hover:text-green-600">
                                    <input type="radio" name="collection" className="mr-2" /> Eid Collection
                                </label>
                                <label className="flex items-center cursor-pointer hover:text-green-600">
                                    <input type="radio" name="collection" className="mr-2" /> Boishakhi Collection
                                </label>
                            </div>
                        ) : (
                            <div className="space-y-2">
                                <label className="flex items-center cursor-pointer hover:text-green-600">
                                    <input type="radio" name="category" className="mr-2" /> Clothing
                                </label>
                                <label className="flex items-center cursor-pointer hover:text-green-600">
                                    <input type="radio" name="category" className="mr-2" /> Jewelry
                                </label>
                                <label className="flex items-center cursor-pointer hover:text-green-600">
                                    <input type="radio" name="category" className="mr-2" /> Accessories
                                </label>
                            </div>
                        )}

                    </div>
                </div>
            )}
        </div>
    );
}

export default Shop;

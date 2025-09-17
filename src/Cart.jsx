import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes, FaTrash } from "react-icons/fa";
import brace1 from "./assets/brace1.jpg";
import brace2 from "./assets/brace2.jpg";
import { useNavigate } from "react-router-dom";


const Cart = ({ open, onClose }) => {
    const [items, setItems] = useState([
        { id: 1, name: "Bright Barbie Bracelet", price: 499, qty: 1, image: brace1 },
        { id: 2, name: "Elegant Bead Necklace", price: 1299, qty: 2, image: brace2 },
    ]);
    const navigate = useNavigate();


    const removeItem = (id) => setItems((prev) => prev.filter((it) => it.id !== id));

    const subTotal = items.reduce((acc, item) => acc + item.price * item.qty, 0);
    const deliveryFee = subTotal > 0 ? 99 : 0;
    const discount = 0;
    const total = subTotal + deliveryFee - discount;

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    className="fixed inset-0 z-50 flex flex-col md:flex-row"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                >
                    {/* Dim background */}
                    <motion.div
                        className="absolute inset-0 bg-black bg-opacity-50"
                        onClick={onClose}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.5 }}
                        exit={{ opacity: 0 }}
                    />

                    {/* Cart Sliding Panel Full Width */}
                    <motion.div
                        className="relative ml-auto w-full flex flex-col md:flex-row h-full"
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "tween", duration: 0.3 }}
                    >
                        {/* Left 75% - Main Cart */}
                        <div className="flex-1 bg-white flex flex-col">
                            {/* Header */}
                            <div className="flex items-center justify-between p-6 border-b">
                                <button onClick={onClose} className="text-gray-600 hover:text-black">
                                    <FaTimes size={24} />
                                </button>
                                <div className="flex-1 text-center">
                                    <h2 className="text-xl font-semibold">Your Cart</h2>
                                </div>
                                <div className="font-medium text-gray-700">{items.length} items</div>
                            </div>

                            {/* Items Table */}
                            <div className="flex-1 overflow-y-auto p-6">
                                {items.length === 0 ? (
                                    <p className="text-center text-gray-500">Your cart is empty.</p>
                                ) : (
                                    <table className="w-full table-auto">
                                        <thead className="border-b">
                                            <tr className="text-left text-gray-600">
                                                <th className="py-2 px-2">Item</th>
                                                <th className="py-2 px-2 text-center">Quantity</th>
                                                <th className="py-2 px-2 text-center">Price</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {items.map((item) => (
                                                <tr key={item.id} className="border-b">
                                                    <td className="py-4 px-2 flex items-center gap-4">
                                                        <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
                                                        <span>{item.name}</span>
                                                    </td>
                                                    <td className="py-4 px-2 text-center">{item.qty}</td>
                                                    <td className="py-4 px-2 text-center ">
                                                        <span className="font-semibold">৳{(item.price * item.qty).toFixed(2)}</span>

                                                    </td>
                                                    <td>
                                                        <button
                                                            onClick={() => removeItem(item.id)}
                                                            className="text-red-500 hover:text-red-700"
                                                        >
                                                            <FaTrash />
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                )}
                            </div>
                        </div>

                        {/* Right 25% - Summary (moves to bottom on mobile) */}
                        <div className="bg-black text-white flex flex-col justify-between p-6 md:w-1/4 md:h-full mt-auto">
                            <div>
                                <h3 className="text-xl font-semibold mb-6">Summary</h3>
                                <div className="flex justify-between mb-2">
                                    <span>Subtotal</span>
                                    <span>৳{subTotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between mb-2">
                                    <span>Delivery Fee</span>
                                    <span>৳{deliveryFee.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between mb-2">
                                    <span>Discount</span>
                                    <span>৳{discount.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between mt-4 font-semibold text-lg">
                                    <span>Total</span>
                                    <span>৳{total.toFixed(2)}</span>
                                </div>
                            </div>

                            <button
                                className="mt-6 w-full py-3 rounded-lg !border !border-white hover:!bg-white hover:text-black transition"
                                onClick={() => {
                                    onClose();              // Close the cart
                                    navigate("/checkout");  // Then go to checkout page
                                }}
                            >
                                Checkout
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default Cart;

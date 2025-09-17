import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import brace1 from "./assets/brace1.jpg";
import brace2 from "./assets/brace2.jpg";

export default function Checkout() {
    const [step, setStep] = useState(1); // 1 = Delivery Info, 2 = Review, 3 = Confirmation
    const navigate = useNavigate();

    // Dummy cart items
    const items = [
        { id: 1, name: "Bright Barbie Bracelet", price: 499, qty: 1, image: brace1 },
        { id: 2, name: "Elegant Bead Necklace", price: 1299, qty: 2, image: brace2 },
    ];

    const subTotal = items.reduce((acc, item) => acc + item.price * item.qty, 0);
    const deliveryFee = subTotal > 0 ? 99 : 0;
    const discount = 0;
    const total = subTotal + deliveryFee - discount;

    return (
        <div className="w-full flex flex-col items-center p-6">
            {/* Progress Bar */}
            <div className="flex items-center justify-center mb-8">
                {[1, 2, 3].map((num, i) => (
                    <div key={num} className="flex items-center">
                        <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold 
              ${step >= num ? "bg-[#67C18C] text-white" : "bg-[#d9d9d9] text-black"}`}
                        >
                            {num}
                        </div>
                        {i < 2 && <div className="w-32 h-[1px] bg-[#d9d9d9]"></div>}
                    </div>
                ))}
            </div>

            {/* Step Labels */}
            <div className="flex justify-center gap-20 mb-12 text-sm font-medium">
                <span className={`${step === 1 ? "text-[#67C18C]" : "text-gray-500"}`}>
                    Delivery Info
                </span>
                <span className={`${step === 2 ? "text-[#67C18C]" : "text-gray-500"}`}>
                    Review Order
                </span>
                <span className={`${step === 3 ? "text-[#67C18C]" : "text-gray-500"}`}>
                    Confirmation
                </span>
            </div>

            {/* Step 1: Delivery Info */}
            {step === 1 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full max-w-5xl">
                    {/* Left Side */}
                    <div>
                        <h2 className="text-lg font-semibold mb-4">Personal Info</h2>
                        <div className="bg-[#fafafa] p-4 rounded-lg shadow-sm mb-6">
                            <div className="flex gap-4 mb-4">
                                <input type="text" placeholder="Name" className="w-1/2 border px-3 py-2 rounded-md" />
                                <input type="text" placeholder="Phone No." className="w-1/2 border px-3 py-2 rounded-md" />
                            </div>
                        </div>

                        <h2 className="text-lg font-semibold mb-2">Payment Info</h2>
                        <p className="mb-6 text-gray-600">Cash on Delivery is available right now</p>

                        <h2 className="text-lg font-semibold mb-2">Notes</h2>
                        <textarea placeholder="Any special instructions..." className="w-full border rounded-md p-3" rows="4"></textarea>
                    </div>

                    {/* Right Side */}
                    <div>
                        <h2 className="text-lg font-semibold mb-4">Delivery Address</h2>

                        <div className="flex gap-2 mb-4">
                            <select className="border px-3 py-2 rounded-md w-full">
                                <option>Home Address</option>
                                <option>Office Address</option>
                            </select>
                            <button className="bg-[#00B5A5] text-black px-4 py-2 rounded-md !border !border-black hover:bg-[#67C18C]">
                                ADD NEW ADDRESS
                            </button>
                        </div>

                        <div className="bg-[#fafafa] p-4 rounded-lg shadow-sm mb-6">
                            <p className="font-semibold">John Doe</p>
                            <p>123, Main Street</p>
                            <p>Kuching, Malaysia</p>
                            <p>+60 123-456-789</p>
                        </div>

                        <div className="flex gap-4">
                            <button className="!border border-black px-4 py-2 rounded-md  hover:bg-gray-100" onClick={() => navigate("/shop")}>
                                Continue Shopping
                            </button>
                            <button className="!bg-[#00B5A5] text-white px-6 py-2 rounded-md hover:bg-[#67C18C]" onClick={() => setStep(2)}>
                                Review Order
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Step 2: Review Order */}
            {step === 2 && (
                <div className="w-full max-w-5xl flex flex-col gap-6">
                    {/* Items Table full width */}
                    <table className="w-full table-auto mb-6">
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
                                    <td className="py-4 px-2 text-center">৳{(item.price * item.qty).toFixed(2)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {/* Delivery Address & Summary */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Left - Delivery Address */}
                        <div className="bg-[#fafafa] p-4 rounded-lg shadow-sm">
                            <h3 className="text-lg font-semibold mb-2">Delivery Address</h3>
                            <p className="font-semibold">John Doe</p>
                            <p>123, Main Street</p>
                            <p>Kuching, Malaysia</p>
                            <p>+60 123-456-789</p>
                        </div>

                        {/* Right - Summary */}
                        <div className="bg-white text-black flex flex-col justify-between p-6 rounded-lg shadow-sm">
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
                    </div>

                    {/* Back & Confirm Buttons */}
                    <div className="flex gap-4 mt-6 justify-end">
                        <button
                            className="!border border-black px-4 py-2 rounded-md hover:bg-gray-100"
                            onClick={() => setStep(1)}
                        >
                            Back
                        </button>
                        <button
                            className="!bg-[#00B5A5] text-white px-6 py-2 rounded-md hover:bg-[#67C18C]"
                            onClick={() => setStep(3)}
                        >
                            Confirm Order
                        </button>
                    </div>

                </div>
            )}

            {/* Step 3: Confirmation */}
            {step === 3 && (
                <div className="w-full max-w-4xl flex flex-col items-center text-center">
                    {/* Big green checkmark in a circular border */}
                    <div className="w-24 h-24 rounded-full border-4 border-[#67C18C] flex items-center justify-center mb-6">
                        <span className="text-4xl text-[#67C18C]">✔️</span>
                    </div>

                    {/* Confirmation Text */}
                    <h2 className="text-xl font-bold mb-2">Your order has been confirmed.</h2>
                    <p className="mb-4 text-gray-600">
                        Thank you for ordering from <span className="font-bold">Beaded Bangladesh</span>
                    </p>

                    {/* Order Code */}
                    <p className="mb-6 text-gray-800">Order Code: #123456789</p>

                    {/* View Order Button */}
                    <button
                        className="!bg-[#00B5A5] text-white px-6 py-2 rounded-md hover:bg-[#67C18C]"
                        onClick={() => window.location.href = "/profile?tab=orders"}
                    >
                        View Your Order
                    </button>
                </div>
            )}


        </div>
    );
}

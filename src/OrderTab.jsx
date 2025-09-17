import React, { useState } from "react";
import brace1 from "./assets/brace1.jpg";
import brace2 from "./assets/brace2.jpg";

const OrderTab = () => {
    const initialOrders = [
        {
            id: "ORD001",
            status: "pending",
            date: "29th March 2024",
            items: [
                { id: 1, name: "Bright Barbie Bracelet", price: 499, qty: 1, image: brace1 },
                { id: 2, name: "Elegant Bead Necklace", price: 1299, qty: 2, image: brace2 },
            ],
        },
        {
            id: "ORD002",
            status: "shipped",
            date: "28th March 2024",
            items: [
                { id: 3, name: "Classic Gold Chain", price: 1999, qty: 1, image: brace2 },
                { id: 4, name: "Silver Ring", price: 899, qty: 3, image: brace1 },
            ],
        },
        {
            id: "ORD003",
            status: "completed",
            date: "27th March 2024",
            items: [
                { id: 5, name: "Pearl Earrings", price: 1599, qty: 1, image: brace1 },
            ],
        },
        {
            id: "ORD004",
            status: "cancelled",
            date: "26th March 2024",
            items: [
                { id: 6, name: "Leather Bracelet", price: 699, qty: 2, image: brace2 },
            ],
        },
        {
            id: "ORD005",
            status: "pending",
            date: "25th March 2024",
            items: [
                { id: 7, name: "Diamond Pendant", price: 4999, qty: 1, image: brace1 },
            ],
        },
    ];

    const statusColors = {
        pending: { bg: "#FFF9C4", text: "#FBC02D" },
        shipped: { bg: "#BBDEFB", text: "#1976D2" },
        completed: { bg: "#C8E6C9", text: "#388E3C" },
        cancelled: { bg: "#FFCDD2", text: "#D32F2F" },
    };

    const tabs = [
        { label: "PROCESSING", status: "pending" },
        { label: "SHIPPED", status: "shipped" },
        { label: "COMPLETED", status: "completed" },
        { label: "CANCELLED", status: "cancelled" },
    ];

    const [activeTab, setActiveTab] = useState("pending");
    const [mobileOpen, setMobileOpen] = useState(null);
    const [selectedOrder, setSelectedOrder] = useState(null);

    const handleTabClick = (status) => {
        if (window.innerWidth < 768) {
            setMobileOpen(mobileOpen === status ? null : status);
        } else {
            setActiveTab(status);
        }
    };

    // Modal Component
    const OrderModal = ({ order, onClose }) => {
        if (!order) return null;

        const subTotal = order.items.reduce((acc, it) => acc + it.price * it.qty, 0);
        const deliveryFee = 99;
        const discount = 0;
        const total = subTotal + deliveryFee - discount;

        return (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 bg-opacity-50">
                <div
                    className="bg-white rounded-lg shadow-lg overflow-y-auto relative 
                               w-full h-full md:w-3/4 md:h-3/4 md:max-w-4xl md:rounded-xl flex flex-col"
                >
                    {/* Close Button */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 text-gray-600 hover:text-black text-2xl"
                    >
                        ✕
                    </button>

                    {/* Heading */}
                    <div className="flex justify-between items-start border-b p-4 pr-12">
                        <div className="flex flex-col">
                            <span className="font-semibold">Order ID: {order.id}</span>
                            <span className="text-gray-600 text-sm">{order.date}</span>
                        </div>
                        <span
                            className="px-2 py-1 rounded-md font-medium text-sm ml-2"
                            style={{
                                backgroundColor: statusColors[order.status].bg,
                                color: statusColors[order.status].text,
                            }}
                        >
                            {order.status.toUpperCase()}
                        </span>
                    </div>

                    {/* Body */}
                    <div className="p-4 flex-1 flex flex-col md:flex-row gap-6 overflow-y-auto">
                        {/* Items Table */}
                        <div className="flex-1 overflow-x-auto">
                            <h2 className="font-semibold text-lg mb-3">Items</h2>
                            <table className="w-full table-auto">
                                <thead className="border-b">
                                    <tr className="text-left text-gray-600">
                                        <th className="py-2 px-2">Item</th>
                                        <th className="py-2 px-2 text-center">Quantity</th>
                                        <th className="py-2 px-2 text-center">Price</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {order.items.map((item) => (
                                        <tr key={item.id} className="border-b">
                                            <td className="py-3 px-2">
                                                <div className="flex items-center gap-3">
                                                    <img
                                                        src={item.image}
                                                        alt={item.name}
                                                        className="w-12 h-12 rounded object-cover border"
                                                    />
                                                    <span>{item.name}</span>
                                                </div>
                                            </td>
                                            <td className="py-3 px-2 text-center">{item.qty}</td>
                                            <td className="py-3 px-2 text-center font-medium">
                                                ৳{(item.price * item.qty).toFixed(2)}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Summary */}
                        <div className="w-full md:w-1/3 bg-[#FAFAFA] p-4 rounded-lg">
                            <h2 className="font-semibold text-lg mb-3">Summary</h2>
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

                    {/* Delivery & Notes */}
                    <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4 border-t">
                        <div>
                            <h3 className="font-semibold mb-1">Delivery Address</h3>
                            <p className="text-sm text-gray-700">
                                123 Main Street, Springfield, USA
                            </p>
                        </div>
                        <div>
                            <h3 className="font-semibold mb-1">Notes</h3>
                            <p className="text-sm text-gray-700">
                                Leave the package at the front door.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="w-full max-w-5xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4">
                {/* Tabs */}
                <div className="md:w-1/4 flex flex-col gap-2">
                    {tabs.map((tab) => {
                        const count = initialOrders.filter((o) => o.status === tab.status).length;
                        const isOpen = mobileOpen === tab.status;

                        return (
                            <div key={tab.status} className="w-full">
                                <div
                                    className={`flex justify-between items-center p-2 rounded-md cursor-pointer max-sm:bg-transparent ${activeTab === tab.status ? "bg-[#E0F7F4]" : "hover:bg-gray-100"
                                        }`}
                                    onClick={() => handleTabClick(tab.status)}
                                >
                                    <span className="font-medium">
                                        {tab.label} ({count})
                                    </span>
                                    {window.innerWidth < 768 && (
                                        <span>{isOpen ? "▲" : "▼"}</span>
                                    )}
                                </div>

                                {/* Mobile dropdown orders */}
                                {window.innerWidth < 768 && isOpen && (
                                    <div className="flex flex-col gap-2 mt-2">
                                        {initialOrders
                                            .filter((o) => o.status === tab.status)
                                            .map((order) => (
                                                <div
                                                    key={order.id}
                                                    className="flex justify-between items-center border p-3 rounded-lg"
                                                >
                                                    <div className="flex flex-col gap-1">
                                                        <span className="text-[#9C9C9C] text-sm">
                                                            ORDER ID: {order.id}
                                                        </span>
                                                        <span className="text-[#9C9C9C] text-sm flex items-center gap-2">
                                                            ORDER STATUS:{" "}
                                                            <span
                                                                className="px-2 py-1 rounded-md font-medium text-xs"
                                                                style={{
                                                                    backgroundColor:
                                                                        statusColors[order.status].bg,
                                                                    color: statusColors[order.status].text,
                                                                }}
                                                            >
                                                                {order.status.toUpperCase()}
                                                            </span>
                                                        </span>
                                                        <button
                                                            className="text-[#1E1E1E] text-sm underline mt-1"
                                                            onClick={() => setSelectedOrder(order)}
                                                        >
                                                            VIEW DETAILS
                                                        </button>
                                                    </div>
                                                    <div className="text-sm text-gray-700">{order.date}</div>
                                                </div>
                                            ))}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* Desktop Orders List */}
                {window.innerWidth >= 768 && (
                    <div className="md:w-3/4 flex flex-col gap-2">
                        {initialOrders
                            .filter((o) => o.status === activeTab)
                            .map((order) => (
                                <div
                                    key={order.id}
                                    className="flex justify-between items-center border p-4 rounded-lg shadow"
                                >
                                    <div className="flex flex-col gap-1">
                                        <span className="text-[#9C9C9C] text-sm">
                                            ORDER ID: {order.id}
                                        </span>
                                        <span className="text-[#9C9C9C] text-sm flex items-center gap-2">
                                            ORDER STATUS:{" "}
                                            <span
                                                className="px-2 py-1 rounded-md font-medium text-xs"
                                                style={{
                                                    backgroundColor: statusColors[order.status].bg,
                                                    color: statusColors[order.status].text,
                                                }}
                                            >
                                                {order.status.toUpperCase()}
                                            </span>
                                        </span>
                                        <button
                                            className="text-[#1E1E1E] text-sm underline mt-1"
                                            onClick={() => setSelectedOrder(order)}
                                        >
                                            VIEW DETAILS
                                        </button>
                                    </div>
                                    <div className="text-sm text-gray-700">{order.date}</div>
                                </div>
                            ))}
                    </div>
                )}
            </div>

            {/* Modal */}
            <OrderModal order={selectedOrder} onClose={() => setSelectedOrder(null)} />
        </div>
    );
};

export default OrderTab;

import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Pencil } from "lucide-react";
import profimg from "./assets/prof.jpeg";
import AddressesTab from "./AddressesTab.jsx";
import OrderTab from "./OrderTab.jsx";
import WishlistTab from "./Wishlist.jsx";

const Profile = () => {
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const initialTab = queryParams.get("tab") || "profile"; // get tab from URL or default to "profile"

    const [activeTab, setActiveTab] = useState(initialTab);
    const [editMode, setEditMode] = useState(false);
    const [changePass, setChangePass] = useState(false);
    const [formData, setFormData] = useState({
        firstName: "John",
        lastName: "Doe",
        email: "john.doe@example.com",
        phone: "+60123456789",
        gender: "Male",
        dob: "1995-05-12",
    });

    const [passwordData, setPasswordData] = useState({
        current: "",
        newPass: "",
        confirm: "",
    });

    const handleChange = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const handlePasswordChange = (field, value) => {
        setPasswordData((prev) => ({ ...prev, [field]: value }));
    };

    const handleSavePassword = () => {
        alert("Password changed successfully!");
        setChangePass(false);
        setPasswordData({ current: "", newPass: "", confirm: "" });
    };

    // If the URL changes while already on the page, update activeTab
    useEffect(() => {
        const tabFromURL = queryParams.get("tab");
        if (tabFromURL && tabFromURL !== activeTab) {
            setActiveTab(tabFromURL);
        }
    }, [location.search]);

    return (
        <div className="flex flex-col items-center p-6 min-h-screen bg-white">
            {/* Profile Picture */}
            <img
                src={profimg}
                alt="Profile"
                className="w-32 h-32 rounded-full object-cover mb-4"
            />

            {/* Name */}
            <h2 className="text-xl font-semibold mb-6">John Doe</h2>

            {/* Tabs */}
            {!changePass && (
                <div className="flex gap-6 mb-8 border-b w-full max-w-3xl justify-center">
                    {["profile", "addresses", "orders", "wishlist"].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`pb-2 ${activeTab === tab
                                ? "border-b-2 border-[#00B5A5] text-[#00B5A5] font-semibold"
                                : "text-gray-600 hover:text-black"
                                }`}
                        >
                            {tab === "profile"
                                ? "PROFILE INFO"
                                : tab === "addresses"
                                    ? "MY ADDRESSES"
                                    : tab === "orders"
                                        ? "MY ORDERS"
                                        : "MY WISHLIST"}
                        </button>
                    ))}
                </div>
            )}

            {/* Tab Content */}
            {!changePass && activeTab === "addresses" && (
                <div className="w-full max-w-4xl">
                    <AddressesTab />
                </div>
            )}

            {!changePass && activeTab === "orders" && (
                <div className="w-full max-w-4xl">
                    <OrderTab />
                </div>
            )}

            {!changePass && activeTab === "wishlist" && (
                <div className="w-full max-w-4xl">
                    <WishlistTab />
                </div>
            )}

            {!changePass && activeTab === "profile" && (
                <div className="w-full max-w-4xl">
                    <div className="bg-[#FAFAFA] p-6 rounded-lg shadow">
                        {/* Header */}
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-semibold">
                                {editMode ? "Edit Profile Info" : "Profile Info"}
                            </h3>
                            <button
                                onClick={() => setEditMode(!editMode)}
                                className="text-[#00B5A5] font-medium flex items-center gap-1 hover:underline"
                            >
                                <Pencil size={16} />
                                {editMode ? "Save" : "Edit"}
                            </button>
                        </div>

                        {/* Profile Info Grid */}
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                            {[
                                { label: "FIRST NAME", field: "firstName" },
                                { label: "LAST NAME", field: "lastName" },
                                { label: "EMAIL", field: "email" },
                                { label: "PHONE NO.", field: "phone" },
                                { label: "GENDER", field: "gender" },
                                { label: "DATE OF BIRTH", field: "dob" },
                            ].map(({ label, field }) => (
                                <div key={field}>
                                    <p className="text-sm font-medium text-[#6D6D6D]">{label}</p>
                                    {editMode ? (
                                        <input
                                            type="text"
                                            value={formData[field]}
                                            onChange={(e) => handleChange(field, e.target.value)}
                                            className="w-full border rounded-md p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-[#00B5A5]"
                                        />
                                    ) : (
                                        <p className="mt-1">{formData[field]}</p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Change Password and Logout links */}
                    <div className="flex justify-end gap-6 mt-6 max-w-4xl w-full">
                        <button
                            onClick={() => setChangePass(true)}
                            className="text-[#00B5A5] font-medium hover:underline"
                        >
                            CHANGE PASSWORD
                        </button>
                        <button
                            onClick={() => (window.location.href = "/")}
                            className="text-[#00B5A5] font-medium hover:underline"
                        >
                            LOGOUT
                        </button>
                    </div>
                </div>
            )}

            {/* Change Password Form */}
            {changePass && (
                <div className="w-full max-w-4xl bg-[#FAFAFA] p-6 rounded-lg shadow">
                    <h3 className="text-lg font-semibold mb-4">Change Password</h3>

                    <div className="text-left mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            CURRENT PASSWORD
                        </label>
                        <input
                            type="password"
                            value={passwordData.current}
                            onChange={(e) => handlePasswordChange("current", e.target.value)}
                            className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-[#00B5A5]"
                            placeholder="Enter current password"
                        />
                    </div>
                    <div className="text-left mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            NEW PASSWORD
                        </label>
                        <input
                            type="password"
                            value={passwordData.newPass}
                            onChange={(e) => handlePasswordChange("newPass", e.target.value)}
                            className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-[#00B5A5]"
                            placeholder="Enter new password"
                        />
                    </div>
                    <div className="text-left mb-6">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            CONFIRM PASSWORD
                        </label>
                        <input
                            type="password"
                            value={passwordData.confirm}
                            onChange={(e) => handlePasswordChange("confirm", e.target.value)}
                            className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-[#00B5A5]"
                            placeholder="Confirm new password"
                        />
                    </div>

                    <div className="flex justify-end gap-4">
                        <button
                            onClick={handleSavePassword}
                            className="!bg-[#00B5A5] text-white py-2 px-4 rounded-md hover:bg-[#67C18C] transition"
                        >
                            SAVE
                        </button>
                        <button
                            onClick={() => setChangePass(false)}
                            className="border py-2 px-4 rounded-md hover:bg-gray-100 transition"
                        >
                            CANCEL
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Profile;

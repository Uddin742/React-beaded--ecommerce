import React, { useState } from "react";
import { Home, Briefcase, Eye, Pencil, Trash, Plus } from "lucide-react";

const AddressesTab = () => {
    const [addresses, setAddresses] = useState([
        {
            type: "HOME",
            icon: <Home size={18} />,
            details: {
                division: "Dhaka",
                district: "Dhaka North",
                area: "Gulshan",
                zipcode: "1212",
                fullAddress: "House 12, Road 5, Gulshan, Dhaka",
            },
            default: true,
        },
        {
            type: "OFFICE",
            icon: <Briefcase size={18} />,
            details: {
                division: "Dhaka",
                district: "Dhaka South",
                area: "Banani",
                zipcode: "1213",
                fullAddress: "Office 34, Road 9, Banani, Dhaka",
            },
            default: false,
        },
    ]);

    const [showForm, setShowForm] = useState(false);
    const [editingIndex, setEditingIndex] = useState(null);

    const [formData, setFormData] = useState({
        addressType: "",
        addressName: "",
        division: "",
        district: "",
        area: "",
        precedence: "",
        fullAddress: "",
        zipcode: "",
    });

    const handleFormChange = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const handleSaveAddress = () => {
        if (editingIndex !== null) {
            const updated = [...addresses];
            updated[editingIndex] = {
                ...updated[editingIndex],
                type: formData.addressType.toUpperCase(),
                icon: formData.addressType.toLowerCase() === "home" ? <Home size={18} /> : <Briefcase size={18} />,
                details: {
                    division: formData.division,
                    district: formData.district,
                    area: formData.area,
                    fullAddress: formData.fullAddress,
                    zipcode: formData.zipcode,
                },
            };
            setAddresses(updated);
        } else {
            const newAddress = {
                type: formData.addressType.toUpperCase(),
                icon: formData.addressType.toLowerCase() === "home" ? <Home size={18} /> : <Briefcase size={18} />,
                details: {
                    division: formData.division,
                    district: formData.district,
                    area: formData.area,
                    fullAddress: formData.fullAddress,
                    zipcode: formData.zipcode,
                },
                default: addresses.length === 0, // first address defaults to default
            };
            setAddresses([...addresses, newAddress]);
        }

        setShowForm(false);
        setEditingIndex(null);
        setFormData({
            addressType: "",
            addressName: "",
            division: "",
            district: "",
            area: "",
            precedence: "",
            fullAddress: "",
            zipcode: "",
        });
    };

    const handleEdit = (index) => {
        const addr = addresses[index];
        setFormData({
            addressType: addr.type,
            addressName: "",
            division: addr.details.division,
            district: addr.details.district,
            area: addr.details.area,
            precedence: "",
            fullAddress: addr.details.fullAddress,
            zipcode: addr.details.zipcode,
        });
        setEditingIndex(index);
        setShowForm(true);
    };

    const handleSetDefault = (index) => {
        const updated = addresses.map((addr, i) => ({
            ...addr,
            default: i === index,
        }));
        setAddresses(updated);
    };

    const handleDelete = (index) => {
        const updated = [...addresses];
        updated.splice(index, 1);
        setAddresses(updated);
    };

    return (
        <div className="w-full max-w-4xl">
            {!showForm ? (
                <>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {addresses.map((addr, idx) => (
                            <div key={idx} className="bg-[#FAFAFA] p-4 rounded-lg shadow relative">
                                {/* Card Header */}
                                <div className="flex justify-between items-center mb-4">
                                    <div className="flex items-center gap-2 font-semibold text-gray-700">
                                        {addr.icon}
                                        <span>{addr.type}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-500">
                                        <Eye size={16} className="hover:text-black cursor-pointer" />
                                        <Pencil
                                            size={16}
                                            className="hover:text-black cursor-pointer"
                                            onClick={() => handleEdit(idx)}
                                        />
                                        <Trash
                                            size={16}
                                            className="hover:text-black cursor-pointer"
                                            onClick={() => handleDelete(idx)}
                                        />
                                    </div>
                                </div>

                                {/* Address Info Grid */}
                                <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                                    <div>
                                        <p className="text-[#6D6D6D] font-medium">DIVISION</p>
                                        <p className="mt-1">{addr.details.division}</p>
                                    </div>
                                    <div>
                                        <p className="text-[#6D6D6D] font-medium">DISTRICT</p>
                                        <p className="mt-1">{addr.details.district}</p>
                                    </div>
                                    <div>
                                        <p className="text-[#6D6D6D] font-medium">AREA</p>
                                        <p className="mt-1">{addr.details.area}</p>
                                    </div>
                                    <div>
                                        <p className="text-[#6D6D6D] font-medium">ZIPCODE</p>
                                        <p className="mt-1">{addr.details.zipcode}</p>
                                    </div>
                                </div>

                                {/* Full Address */}
                                <div>
                                    <p className="text-[#6D6D6D] font-medium">FULL ADDRESS</p>
                                    <p className="mt-1">{addr.details.fullAddress}</p>
                                </div>

                                {/* Default / Set as Default */}
                                <div
                                    className={`mt-2 text-sm font-medium cursor-pointer ${addr.default ? "text-[#EA9442]" : "text-[#00B5A5]"
                                        }`}
                                    onClick={() => !addr.default && handleSetDefault(idx)}
                                >
                                    {addr.default ? "DEFAULT ADDRESS" : "SET AS DEFAULT"}
                                </div>
                            </div>
                        ))}

                        {/* Add New Address Card */}
                        <div
                            className="flex flex-col items-center justify-center border-2 border-dashed border-gray-400 rounded-lg p-6 cursor-pointer hover:border-[#00B5A5] transition"
                            onClick={() => setShowForm(true)}
                        >
                            <Plus size={28} className="text-gray-400 mb-2" />
                            <p className="text-gray-600 font-medium">ADD NEW ADDRESS</p>
                        </div>
                    </div>
                </>
            ) : (
                // Add/Edit Address Form
                <div className="bg-[#FAFAFA] p-6 rounded-lg shadow max-w-4xl mx-auto">
                    <h3 className="text-lg font-semibold mb-4">{editingIndex !== null ? "EDIT ADDRESS" : "ADD NEW ADDRESS"}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                            <label className="text-sm font-medium text-gray-700 mb-1 block">SELECT ADDRESS TYPE</label>
                            <input
                                type="text"
                                value={formData.addressType}
                                onChange={(e) => handleFormChange("addressType", e.target.value)}
                                className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-[#00B5A5]"
                                placeholder="Home / Office"
                            />
                        </div>
                        <div>
                            <label className="text-sm font-medium text-gray-700 mb-1 block">ADDRESS NAME (OPTIONAL)</label>
                            <input
                                type="text"
                                value={formData.addressName}
                                onChange={(e) => handleFormChange("addressName", e.target.value)}
                                className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-[#00B5A5]"
                            />
                        </div>
                        <div>
                            <label className="text-sm font-medium text-gray-700 mb-1 block">SELECT DIVISION</label>
                            <input
                                type="text"
                                value={formData.division}
                                onChange={(e) => handleFormChange("division", e.target.value)}
                                className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-[#00B5A5]"
                            />
                        </div>
                        <div>
                            <label className="text-sm font-medium text-gray-700 mb-1 block">SELECT DISTRICT</label>
                            <input
                                type="text"
                                value={formData.district}
                                onChange={(e) => handleFormChange("district", e.target.value)}
                                className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-[#00B5A5]"
                            />
                        </div>
                        <div>
                            <label className="text-sm font-medium text-gray-700 mb-1 block">SELECT AREA</label>
                            <input
                                type="text"
                                value={formData.area}
                                onChange={(e) => handleFormChange("area", e.target.value)}
                                className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-[#00B5A5]"
                            />
                        </div>
                        <div>
                            <label className="text-sm font-medium text-gray-700 mb-1 block">PRECEDENCE</label>
                            <input
                                type="text"
                                value={formData.precedence}
                                onChange={(e) => handleFormChange("precedence", e.target.value)}
                                className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-[#00B5A5]"
                            />
                        </div>
                    </div>

                    <div className="mb-4">
                        <label className="text-sm font-medium text-gray-700 mb-1 block">FULL ADDRESS</label>
                        <input
                            type="text"
                            value={formData.fullAddress}
                            onChange={(e) => handleFormChange("fullAddress", e.target.value)}
                            className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-[#00B5A5]"
                        />
                    </div>
                    <div className="mb-6">
                        <label className="text-sm font-medium text-gray-700 mb-1 block">ZIP CODE</label>
                        <input
                            type="text"
                            value={formData.zipcode}
                            onChange={(e) => handleFormChange("zipcode", e.target.value)}
                            className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-[#00B5A5]"
                        />
                    </div>

                    <div className="flex justify-end gap-4">
                        <button
                            onClick={handleSaveAddress}
                            className="!bg-[#00B5A5] text-white py-2 px-4 rounded-md hover:bg-[#67C18C] transition"
                        >
                            SAVE ADDRESS
                        </button>
                        <button
                            onClick={() => {
                                setShowForm(false);
                                setEditingIndex(null);
                            }}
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

export default AddressesTab;

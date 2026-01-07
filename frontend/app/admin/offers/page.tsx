"use client";
import React, { useState, useEffect } from "react";
import api from "@/lib/api";
import { Trash2 } from "lucide-react";

interface Offer {
    id: number;
    name: string;
    discount_type: "percentage" | "fixed_amount";
    discount_value: number;
    start_date: string;
    end_date: string;
    is_active: boolean;
}

interface MenuItem {
    id: number;
    name: string;
}

export default function OffersPage() {
    const [offers, setOffers] = useState<Offer[]>([]);
    const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
    const [loading, setLoading] = useState(true);

    // Form
    const [name, setName] = useState("");
    const [discountType, setDiscountType] = useState("percentage");
    const [discountValue, setDiscountValue] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [selectedItems, setSelectedItems] = useState<number[]>([]);

    const fetchData = async () => {
        try {
            const [offersRes, itemsRes] = await Promise.all([
                api.get("/offers/"),
                api.get("/menu/items")
            ]);
            setOffers(offersRes.data);
            setMenuItems(itemsRes.data);
        } catch (error) {
            console.error("Failed to fetch data", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.post("/offers/", {
                name,
                discount_type: discountType,
                discount_value: parseFloat(discountValue),
                start_date: startDate,
                end_date: endDate,
                item_ids: selectedItems,
                is_active: true
            });
            // Reset form
            setName("");
            setDiscountValue("");
            setStartDate("");
            setEndDate("");
            setSelectedItems([]);
            fetchData();
        } catch (error) {
            console.error("Failed to create offer", error);
            alert("Failed to create offer");
        }
    };

    const toggleItemSelection = (id: number) => {
        if (selectedItems.includes(id)) {
            setSelectedItems(selectedItems.filter(item => item !== id));
        } else {
            setSelectedItems([...selectedItems, id]);
        }
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">Offers Management</h1>

            <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-semibold mb-4 text-gray-700">Create New Offer</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Offer Name</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-slate-500"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Discount Value</label>
                            <input
                                type="number"
                                step="0.01"
                                value={discountValue}
                                onChange={(e) => setDiscountValue(e.target.value)}
                                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-slate-500"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Discount Type</label>
                            <select
                                value={discountType}
                                onChange={(e) => setDiscountType(e.target.value)}
                                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-slate-500"
                            >
                                <option value="percentage">Percentage (%)</option>
                                <option value="fixed_amount">Fixed Amount ($)</option>
                            </select>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                                <input
                                    type="date"
                                    value={startDate}
                                    onChange={(e) => setStartDate(e.target.value)}
                                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-slate-500"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                                <input
                                    type="date"
                                    value={endDate}
                                    onChange={(e) => setEndDate(e.target.value)}
                                    className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-slate-500"
                                    required
                                />
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Applicable Items (Optional)</label>
                        <div className="border border-gray-200 rounded p-4 max-h-48 overflow-y-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
                            {menuItems.map(item => (
                                <label key={item.id} className="flex items-center space-x-2 text-sm text-gray-700 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={selectedItems.includes(item.id)}
                                        onChange={() => toggleItemSelection(item.id)}
                                        className="rounded text-slate-800 focus:ring-slate-500"
                                    />
                                    <span>{item.name}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="px-6 py-2 bg-slate-800 text-white rounded hover:bg-slate-700 transition"
                    >
                        Create Offer
                    </button>
                </form>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-semibold mb-4 text-gray-700">Active Offers</h2>
                {loading ? (
                    <p>Loading...</p>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {offers.map((offer) => (
                            <div
                                key={offer.id}
                                className="p-4 border border-gray-200 rounded bg-gray-50 space-y-2 relative"
                            >
                                <div className="flex justify-between items-start">
                                    <h3 className="font-bold text-lg text-gray-800">{offer.name}</h3>
                                    <div className="flex items-center space-x-2">
                                        <span className={`px-2 py-1 text-xs rounded-full ${offer.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                            {offer.is_active ? 'Active' : 'Inactive'}
                                        </span>
                                        <button
                                            type="button"
                                            onClick={async (e) => {
                                                e.stopPropagation();
                                                e.preventDefault();
                                                if (window.confirm("Delete this offer?")) {
                                                    try {
                                                        await api.delete(`/offers/${offer.id}`);
                                                        fetchData();
                                                    } catch (e) {
                                                        console.error(e);
                                                        alert("Failed to delete offer");
                                                    }
                                                }
                                            }}
                                            className="text-red-500 hover:text-red-700 p-1 z-10"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </div>
                                <p className="text-gray-600">
                                    {offer.discount_type === 'percentage'
                                        ? `${offer.discount_value}% OFF`
                                        : `$${offer.discount_value} OFF`}
                                </p>
                                <p className="text-xs text-gray-500">
                                    Valid: {offer.start_date} to {offer.end_date}
                                </p>
                            </div>
                        ))}
                        {offers.length === 0 && (
                            <p className="text-gray-500 italic">No offers found.</p>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

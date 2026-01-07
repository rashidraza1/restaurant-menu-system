"use client";
import React, { useState, useEffect } from "react";
import api from "@/lib/api";
import { Trash2 } from "lucide-react";

interface Category {
    id: number;
    name: string;
}

interface Offer {
    id: number;
    name: string;
    discount_type: "percentage" | "fixed_amount";
    discount_value: number;
}

interface MenuItem {
    id: number;
    name: string;
    description: string;
    price: number;
    category_id: number;
    is_active: boolean;
    image_url?: string;
    offers?: Offer[];
}

export default function MenuPage() {
    const [items, setItems] = useState<MenuItem[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);

    // Form state
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [categoryId, setCategoryId] = useState("");
    const [image, setImage] = useState<File | null>(null);

    const fetchData = async () => {
        try {
            const [itemsRes, catsRes] = await Promise.all([
                api.get("/menu/items"),
                api.get("/menu/categories")
            ]);
            setItems(itemsRes.data);
            setCategories(catsRes.data);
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
        const formData = new FormData();
        formData.append("name", name);
        formData.append("description", description);
        formData.append("price", price);
        formData.append("category_id", categoryId);
        if (image) {
            formData.append("image", image);
        }

        try {
            await api.post("/menu/items", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });
            // Reset form
            setName("");
            setDescription("");
            setPrice("");
            setCategoryId("");
            setImage(null);
            fetchData();
        } catch (error) {
            console.error("Failed to create item", error);
            alert("Failed to create menu item");
        }
    };



    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">Menu Management</h1>

            <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-semibold mb-4 text-gray-700">Add New Menu Item</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-slate-500"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
                            <input
                                type="number"
                                step="0.01"
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-slate-500"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                            <select
                                value={categoryId}
                                onChange={(e) => setCategoryId(e.target.value)}
                                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-slate-500"
                                required
                            >
                                <option value="">Select Category</option>
                                {categories.map(cat => (
                                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Image</label>
                            <input
                                type="file"
                                onChange={(e) => setImage(e.target.files ? e.target.files[0] : null)}
                                className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-slate-500"
                                accept="image/*"
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-slate-500"
                            rows={3}
                        />
                    </div>
                    <button
                        type="submit"
                        className="px-6 py-2 bg-slate-800 text-white rounded hover:bg-slate-700 transition"
                    >
                        Add Menu Item
                    </button>
                </form>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-semibold mb-4 text-gray-700">Menu Items</h2>
                {loading ? (
                    <p>Loading...</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-100 text-gray-700">
                                    <th className="p-3 border-b">Image</th>
                                    <th className="p-3 border-b">Name</th>
                                    <th className="p-3 border-b">Category</th>
                                    <th className="p-3 border-b">Price</th>
                                    <th className="p-3 border-b">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {items.map((item) => (
                                    <tr key={item.id} className="hover:bg-gray-50 border-b">
                                        <td className="p-3">
                                            {item.image_url && (
                                                <img
                                                    src={`http://localhost:8000${item.image_url}`}
                                                    alt={item.name}
                                                    className="w-12 h-12 object-cover rounded"
                                                />
                                            )}
                                        </td>
                                        <td className="p-3 font-medium text-gray-800">
                                            {item.name}
                                            <div className="text-sm text-gray-500 font-normal truncate max-w-xs">{item.description}</div>
                                            {item.offers && item.offers.length > 0 && (
                                                <div className="mt-1 flex flex-wrap gap-1">
                                                    {item.offers.map(offer => (
                                                        <span key={offer.id} className="text-xs bg-yellow-100 text-yellow-800 px-1.5 py-0.5 rounded border border-yellow-200">
                                                            {offer.name} ({offer.discount_type === 'percentage' ? `${offer.discount_value}%` : `$${offer.discount_value}`})
                                                        </span>
                                                    ))}
                                                </div>
                                            )}
                                        </td>
                                        <td className="p-3 text-gray-600">
                                            {categories.find(c => c.id === item.category_id)?.name || item.category_id}
                                        </td>
                                        <td className="p-3 text-gray-800">${item.price}</td>
                                        <td className="p-3">
                                            <button
                                                type="button"
                                                onClick={async (e) => {
                                                    e.stopPropagation();
                                                    e.preventDefault();
                                                    if (window.confirm("Are you sure you want to delete this item?")) {
                                                        try {
                                                            await api.delete(`/menu/items/${item.id}`);
                                                            fetchData();
                                                        } catch (error) {
                                                            console.error("Failed to delete item", error);
                                                            alert("Failed to delete item");
                                                        }
                                                    }
                                                }}
                                                className="text-red-600 hover:text-red-800 p-1"
                                                title="Delete"
                                            >
                                                <Trash2 size={20} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {items.length === 0 && (
                            <p className="text-center p-4 text-gray-500 italic">No menu items found.</p>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

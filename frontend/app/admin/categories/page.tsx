"use client";
import React, { useState, useEffect } from "react";
import api from "@/lib/api";
import { Trash2 } from "lucide-react";

interface Category {
    id: number;
    name: string;
}

export default function CategoriesPage() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [newCategoryName, setNewCategoryName] = useState("");
    const [loading, setLoading] = useState(true);

    const fetchCategories = async () => {
        try {
            const response = await api.get("/menu/categories");
            setCategories(response.data);
        } catch (error) {
            console.error("Failed to fetch categories", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const handleCreateCategory = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.post("/menu/categories", { name: newCategoryName });
            setNewCategoryName("");
            fetchCategories();
        } catch (error) {
            console.error("Failed to create category", error);
            alert("Failed to create category");
        }
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">Category Management</h1>

            <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-semibold mb-4 text-gray-700">Add New Category</h2>
                <form onSubmit={handleCreateCategory} className="flex gap-4">
                    <input
                        type="text"
                        value={newCategoryName}
                        onChange={(e) => setNewCategoryName(e.target.value)}
                        placeholder="Category Name"
                        className="flex-1 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-slate-500"
                        required
                    />
                    <button
                        type="submit"
                        className="px-6 py-2 bg-slate-800 text-white rounded hover:bg-slate-700 transition"
                    >
                        Add Category
                    </button>
                </form>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-semibold mb-4 text-gray-700">Existing Categories</h2>
                {loading ? (
                    <p>Loading...</p>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {categories.map((category) => (
                            <div
                                key={category.id}
                                className="p-4 border border-gray-200 rounded flex justify-between items-center bg-gray-50"
                            >
                                <span className="font-medium text-gray-800">{category.name}</span>
                                <div className="flex items-center space-x-4">
                                    <span className="text-xs text-gray-400">ID: {category.id}</span>
                                    <button
                                        type="button"
                                        onClick={async (e) => {
                                            e.stopPropagation();
                                            e.preventDefault();
                                            if (window.confirm("Delete this category? Items in this category might be affected.")) {
                                                try {
                                                    await api.delete(`/menu/categories/${category.id}`);
                                                    fetchCategories();
                                                } catch (e) {
                                                    console.error(e);
                                                    alert("Failed to delete category");
                                                }
                                            }
                                        }}
                                        className="text-red-500 hover:text-red-700 p-1 z-10"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        ))}
                        {categories.length === 0 && (
                            <p className="text-gray-500 italic">No categories found.</p>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

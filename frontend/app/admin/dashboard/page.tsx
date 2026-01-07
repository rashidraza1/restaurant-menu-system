"use client";
import React, { useEffect, useState } from "react";
import api from "@/lib/api";
import { Copy, Tag, Percent } from "lucide-react"; // Note: lucide-react needs to be installed

export default function Dashboard() {
    const [stats, setStats] = useState({
        categories: 0,
        items: 0,
        offers: 0
    });

    useEffect(() => {
        // This will fail if backend is not running or authenticated, so we wrap in try/catch safely
        const fetchData = async () => {
            try {
                const [catsRes, itemsRes, offersRes] = await Promise.all([
                    api.get("/menu/categories"),
                    api.get("/menu/items"),
                    api.get("/offers")
                ]);

                setStats({
                    categories: catsRes.data.length,
                    items: itemsRes.data.length,
                    offers: offersRes.data.length
                });
            } catch (error) {
                console.error("Failed to fetch dashboard stats", error);
            }
        };

        fetchData();
    }, []);

    return (
        <div>
            <h1 className="text-3xl font-bold mb-8 text-slate-800">Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 bg-white rounded-lg shadow-md border-l-4 border-blue-500">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500 font-semibold uppercase">Categories</p>
                            <h3 className="text-3xl font-bold text-slate-800 mt-2">{stats.categories}</h3>
                        </div>
                        <div className="p-3 bg-blue-100 rounded-full text-blue-600">
                            <Copy size={24} />
                        </div>
                    </div>
                </div>

                <div className="p-6 bg-white rounded-lg shadow-md border-l-4 border-green-500">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500 font-semibold uppercase">Menu Items</p>
                            <h3 className="text-3xl font-bold text-slate-800 mt-2">{stats.items}</h3>
                        </div>
                        <div className="p-3 bg-green-100 rounded-full text-green-600">
                            <Tag size={24} />
                        </div>
                    </div>
                </div>

                <div className="p-6 bg-white rounded-lg shadow-md border-l-4 border-purple-500">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500 font-semibold uppercase">Active Offers</p>
                            <h3 className="text-3xl font-bold text-slate-800 mt-2">{stats.offers}</h3>
                        </div>
                        <div className="p-3 bg-purple-100 rounded-full text-purple-600">
                            <Percent size={24} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

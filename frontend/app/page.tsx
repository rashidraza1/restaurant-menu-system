"use client";
import React, { useEffect, useState } from "react";
import api from "@/lib/api";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { useCart } from "../context/CartContext";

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
  image_url: string;
  category_id: number;
  offers: Offer[];
}

export default function Home() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [items, setItems] = useState<MenuItem[]>([]);
  const [filteredItems, setFilteredItems] = useState<MenuItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [catsRes, itemsRes] = await Promise.all([
          api.get("/menu/categories"),
          api.get("/menu/items")
        ]);
        setCategories(catsRes.data);
        setItems(itemsRes.data);
        setFilteredItems(itemsRes.data);
      } catch (error) {
        console.error("Failed to load menu data", error);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    let result = items;
    if (selectedCategory) {
      result = result.filter(item => item.category_id === selectedCategory);
    }
    if (searchQuery) {
      result = result.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    setFilteredItems(result);
  }, [selectedCategory, searchQuery, items]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      {/* Categories */}
      <div className="bg-white border-b overflow-x-auto">
        <div className="container mx-auto px-4 flex space-x-8 py-4">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`whitespace-nowrap pb-2 border-b-2 transition ${selectedCategory === null ? "border-red-500 text-red-500 font-bold" : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
          >
            All Items
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`whitespace-nowrap pb-2 border-b-2 transition ${selectedCategory === cat.id ? "border-red-500 text-red-500 font-bold" : "border-transparent text-gray-600 hover:text-gray-900"
                }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Grid */}
      <main className="container mx-auto px-4 py-8">
        <h2 className="text-xl font-bold mb-6 text-slate-800">
          {selectedCategory ? categories.find(c => c.id === selectedCategory)?.name : "All Menu Items"}
        </h2>

        {filteredItems.length === 0 ? (
          <p className="text-center text-gray-500 mt-10">No items found.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <div key={item.id} className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden flex flex-col">
                <div className="h-48 bg-gray-200 relative">
                  {item.image_url ? (
                    <img src={`http://localhost:8000${item.image_url}`} alt={item.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="flex items-center justify-center h-full text-gray-400">No Image</div>
                  )}
                  {item.offers && item.offers.length > 0 && (
                    <span className="absolute top-2 left-2 bg-yellow-400 text-yellow-900 px-2 py-1 rounded-full text-xs font-bold shadow uppercase">
                      {item.offers[0].discount_type === 'percentage'
                        ? `${item.offers[0].discount_value}% OFF`
                        : `$${item.offers[0].discount_value} OFF`}
                    </span>
                  )}
                  <span className="absolute top-2 right-2 bg-white px-2 py-1 rounded-full text-sm font-bold shadow">
                    ${item.price.toFixed(2)}
                  </span>
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <h3 className="text-lg font-bold text-slate-800">{item.name}</h3>
                  <p className="text-gray-600 text-sm mt-1 flex-1">{item.description}</p>
                  <button
                    onClick={() => addToCart(item)}
                    className="mt-4 w-full bg-red-500 text-white py-2 rounded hover:bg-red-600 transition"
                  >
                    Add to Order
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

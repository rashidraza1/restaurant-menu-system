"use client";
import React from 'react';
import { X, Plus, Minus, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import Image from 'next/image';

export default function Cart() {
    const {
        isCartOpen,
        toggleCart,
        cartItems,
        removeFromCart,
        updateQuantity,
        cartTotal,
        clearCart
    } = useCart();

    if (!isCartOpen) return null;

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black bg-opacity-50 z-50 transition-opacity"
                onClick={toggleCart}
            />

            {/* Sidebar */}
            <div className="fixed inset-y-0 right-0 w-full max-w-md bg-white shadow-xl z-50 flex flex-col transform transition-transform duration-300 ease-in-out">
                {/* Header */}
                <div className="p-4 border-b flex items-center justify-between bg-slate-50">
                    <h2 className="text-xl font-bold text-slate-800">Your Order</h2>
                    <button
                        onClick={toggleCart}
                        className="p-2 hover:bg-gray-200 rounded-full transition"
                    >
                        <X size={24} />
                    </button>
                </div>

                {/* Items */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {cartItems.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-gray-500 space-y-4">
                            <span className="text-6xl">🛒</span>
                            <p className="text-lg">Your cart is empty</p>
                            <button
                                onClick={toggleCart}
                                className="text-red-500 font-semibold hover:underline"
                            >
                                Start Browsing
                            </button>
                        </div>
                    ) : (
                        cartItems.map((item) => (
                            <div key={item.id} className="flex items-center space-x-4 bg-white p-3 rounded-lg border shadow-sm">
                                <div className="h-20 w-20 relative flex-shrink-0 bg-gray-100 rounded">
                                    {/* Use img tag for simplicity with localhost URL, next/image requires config */}
                                    {item.image_url ? (
                                        <img
                                            src={`http://localhost:8000${item.image_url}`}
                                            alt={item.name}
                                            className="w-full h-full object-cover rounded"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-xs text-gray-400">No Image</div>
                                    )}
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-semibold text-slate-800">{item.name}</h3>
                                    <p className="text-red-500 font-bold">${item.price.toFixed(2)}</p>

                                    <div className="flex items-center mt-2 space-x-3">
                                        <div className="flex items-center border rounded-full">
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                className="p-1 hover:bg-gray-100 rounded-l-full"
                                            >
                                                <Minus size={16} />
                                            </button>
                                            <span className="px-2 text-sm font-medium">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                className="p-1 hover:bg-gray-100 rounded-r-full"
                                            >
                                                <Plus size={16} />
                                            </button>
                                        </div>
                                        <button
                                            onClick={() => removeFromCart(item.id)}
                                            className="text-gray-400 hover:text-red-500 transition"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </div>
                                <div className="text-right font-semibold text-slate-700">
                                    ${(item.price * item.quantity).toFixed(2)}
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer */}
                {cartItems.length > 0 && (
                    <div className="p-6 bg-slate-50 border-t space-y-4">
                        <div className="flex justify-between items-center text-lg font-bold text-slate-800">
                            <span>Total</span>
                            <span>${cartTotal.toFixed(2)}</span>
                        </div>
                        <button
                            className="w-full bg-red-600 text-white py-3 rounded-lg font-bold text-lg hover:bg-red-700 transition shadow-lg flex items-center justify-center space-x-2"
                            onClick={() => alert('Checkout functionality coming soon!')}
                        >
                            <span>Checkout</span>
                            <span>•</span>
                            <span>${cartTotal.toFixed(2)}</span>
                        </button>
                        <button
                            onClick={clearCart}
                            className="w-full text-gray-500 text-sm hover:text-gray-700 underline"
                        >
                            Clear Cart
                        </button>
                    </div>
                )}
            </div>
        </>
    );
}

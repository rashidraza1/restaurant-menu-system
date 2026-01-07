"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { Search, ShoppingBag, Menu, X, User } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface HeaderProps {
    searchQuery: string;
    setSearchQuery: (query: string) => void;
}

export default function Header({ searchQuery, setSearchQuery }: HeaderProps) {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { toggleCart, cartItems } = useCart();

    const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <header className="bg-white shadow sticky top-0 z-50">
            <div className="container mx-auto px-4 py-3">
                <div className="flex items-center justify-between">
                    {/* Brand */}
                    <Link href="/" className="flex items-center space-x-2">
                        <ShoppingBag className="text-red-500" size={28} />
                        <span className="text-2xl font-bold text-slate-800 tracking-tight">FreshBites</span>
                    </Link>

                    {/* Desktop Search */}
                    <div className="hidden md:flex relative w-full max-w-sm mx-8">
                        <input
                            type="text"
                            placeholder="Search for food..."
                            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent bg-gray-50 transition-all"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-6">
                        <Link href="/" className="font-medium text-gray-600 hover:text-red-500 transition">
                            Home
                        </Link>
                        <a href="#menu" className="font-medium text-gray-600 hover:text-red-500 transition">
                            Menu
                        </a>
                        <Link href="/admin/login" className="flex items-center space-x-1 font-medium text-gray-600 hover:text-red-500 transition">
                            <User size={18} />
                            <span>Admin</span>
                        </Link>
                        <button
                            onClick={toggleCart}
                            className="relative p-2 text-gray-600 hover:text-red-500 transition"
                        >
                            <ShoppingBag size={24} />
                            {itemCount > 0 && (
                                <span className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                                    {itemCount}
                                </span>
                            )}
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2 text-gray-600"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile Search & Menu */}
                {isMobileMenuOpen && (
                    <div className="md:hidden mt-4 pb-4 border-t border-gray-100 pt-4 space-y-4">
                        <div className="relative w-full">
                            <input
                                type="text"
                                placeholder="Search..."
                                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-red-500 bg-gray-50"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
                        </div>
                        <nav className="flex flex-col space-y-3">
                            <Link href="/" className="font-medium text-gray-600 hover:text-red-500" onClick={() => setIsMobileMenuOpen(false)}>
                                Home
                            </Link>
                            <a href="#menu" className="font-medium text-gray-600 hover:text-red-500" onClick={() => setIsMobileMenuOpen(false)}>
                                Menu
                            </a>
                            <Link href="/admin/login" className="font-medium text-gray-600 hover:text-red-500" onClick={() => setIsMobileMenuOpen(false)}>
                                Admin Login
                            </Link>
                            <button
                                onClick={() => { setIsMobileMenuOpen(false); toggleCart(); }}
                                className="flex items-center space-x-2 font-medium text-gray-600 hover:text-red-500"
                            >
                                <ShoppingBag size={20} />
                                <span>Cart ({itemCount})</span>
                            </button>
                        </nav>
                    </div>
                )}
            </div>
        </header>
    );
}

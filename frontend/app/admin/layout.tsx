"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();
    const pathname = usePathname();
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token && pathname !== "/admin/login") {
            router.push("/admin/login");
        } else {
            setIsAuthenticated(true);
        }
    }, [router, pathname]);

    if (pathname === "/admin/login") {
        return <>{children}</>;
    }

    if (!isAuthenticated) return null;

    return (
        <div className="flex h-screen bg-gray-100">
            <aside className="w-64 bg-slate-800 text-white flex flex-col">
                <div className="p-6 text-2xl font-bold border-b border-slate-700">
                    Admin Panel
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    <Link href="/admin/dashboard" className={`block px-4 py-2 rounded hover:bg-slate-700 ${pathname === '/admin/dashboard' ? 'bg-slate-700' : ''}`}>
                        Dashboard
                    </Link>
                    <Link href="/admin/categories" className={`block px-4 py-2 rounded hover:bg-slate-700 ${pathname.startsWith('/admin/categories') ? 'bg-slate-700' : ''}`}>
                        Categories
                    </Link>
                    <Link href="/admin/menu" className={`block px-4 py-2 rounded hover:bg-slate-700 ${pathname.startsWith('/admin/menu') ? 'bg-slate-700' : ''}`}>
                        Menu Management
                    </Link>
                    <Link href="/admin/offers" className={`block px-4 py-2 rounded hover:bg-slate-700 ${pathname.startsWith('/admin/offers') ? 'bg-slate-700' : ''}`}>
                        Offers
                    </Link>
                </nav>
                <div className="p-4 border-t border-slate-700">
                    <button
                        onClick={() => {
                            localStorage.removeItem("token");
                            router.push("/admin/login");
                        }}
                        className="w-full px-4 py-2 bg-red-600 rounded hover:bg-red-700 transition"
                    >
                        Logout
                    </button>
                </div>
            </aside>
            <main className="flex-1 overflow-y-auto p-8">
                {children}
            </main>
        </div>
    );
}

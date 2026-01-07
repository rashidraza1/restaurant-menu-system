import React from 'react';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-white pt-10 pb-6">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    <div>
                        <h3 className="text-xl font-bold mb-4">FreshBites</h3>
                        <p className="text-slate-300 mb-4">
                            Serving delicious, fresh food made with love. Experience the best dining in town.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="hover:text-red-500 transition"><Facebook size={20} /></a>
                            <a href="#" className="hover:text-red-500 transition"><Instagram size={20} /></a>
                            <a href="#" className="hover:text-red-500 transition"><Twitter size={20} /></a>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-slate-200">Contact Us</h3>
                        <ul className="space-y-3 text-slate-300">
                            <li className="flex items-start space-x-3">
                                <MapPin size={18} className="mt-1 text-red-500" />
                                <span>123 Food Street, Tasty City<br />FC 12345</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Phone size={18} className="text-red-500" />
                                <span>(123) 456-7890</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Mail size={18} className="text-red-500" />
                                <span>hello@freshbites.com</span>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-slate-200">Opening Hours</h3>
                        <ul className="space-y-2 text-slate-300">
                            <li className="flex justify-between">
                                <span>Mon - Fri</span>
                                <span>10:00 AM - 10:00 PM</span>
                            </li>
                            <li className="flex justify-between">
                                <span>Saturday</span>
                                <span>11:00 AM - 11:00 PM</span>
                            </li>
                            <li className="flex justify-between">
                                <span>Sunday</span>
                                <span>11:00 AM - 9:00 PM</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-700 pt-6 text-center text-slate-400 text-sm">
                    <p>&copy; {new Date().getFullYear()} FreshBites. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}

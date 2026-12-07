"use client";

import { ArrowRight, Instagram, Mail, MapPin, Phone, Waves, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FiInstagram, FiLinkedin } from "react-icons/fi";
import { LiaLinkedin } from "react-icons/lia";

export default function Footer() {
    return (
        <footer className="w-full flex justify-center bg-white  ">
            <div className="w-full max-w-6xl bg-black md:mb-6 rounded-b-none rounded-t-3xl text-white md:rounded-3xl">

                <div className="w-full max-w-6xl bg-black text-white rounded-3xl p-10 md:p-14 md:pb-5 flex flex-col md:flex-row gap-12 relative">

                    {/* LEFT SECTION */}
                    <div className="flex-1">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-14 h-14 bg-zinc-800 rounded-xl p-1">
                                <Image
                                    alt="Verito Studio"
                                    src='/images/image.png'
                                    height={100}
                                    width={100}
                                    className="rounded-lg"
                                />
                            </div>
                            <div className="leading-tight">
                                <p className="font-semibold">Verito</p>
                                <p className="text-sm text-gray-400">Studio</p>
                            </div>
                        </div>

                        <p className="text-gray-400 mt-4">Verito Studio crafts powerful digital identities through websites, social media, and content that help brands grow, convert, and stand out online.</p>

                        <h3 className="text-xl md:text-2xl font-semibold leading-snug mt-6">
                            Let’s Build Your Digital Presence
                        </h3>

                        <Link href="https://cal.com/verito-studio">
                        <button className="relative w-full md:w-1/2 bg-zinc-900 text-sm text-gray-300 border border-zinc-800 rounded-2xl px-4 py-3 pr-10 outline-none flex mt-3">
                            Swipe
                            <span className="absolute top-1/2 -translate-y-1/2 right-1 bg-zinc-800 rounded-lg p-2 hover:bg-zinc-700 transition">
                                <ArrowRight size={16} />
                            </span>
                        </button>
                        </Link>

                    </div>

                    {/* CENTER SECTION */}
                    <div className="flex flex-col md:flex-row gap-6 md:gap-10 relative md:py-10 text-gray-400">
                        {/* vertical divider */}
                        <div className="hidden md:block absolute left-0 top-10 w-px h-[70%] bg-zinc-800" />

                        <div className="md:mx-9 text-gray-300 flex flex-col justify-start md:justify-center items-start gap-3 shrink-0">
                            <Link href="/about" className="hover:text-white text-gray-400 transition-all duration-200">
                                About Us
                            </Link>
                            <Link href="https://cal.com/verito-studio" className="hover:text-white text-gray-400 transition-all duration-200">
                                Contact
                            </Link>
                            <Link href="/privacy-policy" className="hover:text-white text-gray-400 transition-all duration-200">
                                Privacy Policy
                            </Link>
                            <Link href="/terms" className="hover:text-white text-gray-400 transition-all duration-200">
                                Terms &amp; Conditions
                            </Link>
                        </div>

                        <div className="w-full md:mr-2.5 text-gray-300 flex flex-col justify-center items-start gap-4">
                            <p className="hover:text-white text-gray-400 transition-all duration-200 items-start flex gap-2.5 max-w-xs leading-relaxed">
                                <MapPin className="shrink-0 mt-1" size={18} />
                                <span>402, Om Sai Apartment, Lane No. 5, Madhuban Society, Old Sangvi, Pimpri-Chinchwad, Maharashtra 411027</span>
                            </p>
                            <a
                                href="mailto:support@veritostudio.in"
                                className="hover:text-white text-gray-400 transition-all duration-200 flex items-center gap-2.5"
                            >
                                <Mail className="shrink-0" size={18} />
                                <span>support@veritostudio.in</span>
                            </a>
                        </div>
                    </div>


                    {/* RIGHT SOCIAL BUTTONS */}
                    <div className="flex md:flex-col items-center gap-4 justify-center">
                        <a
                            href="https://www.instagram.com/verito.studio?cnvx=MWRhZW5mYXZ1NDZtZQ=="
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Verito Studio on Instagram"
                            className="w-10 h-10 border border-zinc-700 rounded-full flex items-center justify-center text-gray-300 hover:text-white hover:bg-zinc-800 transition"
                        >
                            <FiInstagram size={18} />
                        </a>
                        <a
                            href="https://www.linkedin.com/company/vertio-studio/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Verito Studio on LinkedIn"
                            className="w-10 h-10 border border-zinc-700 rounded-full flex items-center justify-center text-gray-300 hover:text-white hover:bg-zinc-800 transition"
                        >
                            <FiLinkedin size={18} />
                        </a>
                    </div>


                </div>
                    <div className=" p-4 border-t border-zinc-700/50 md:mx-20 flex justify-between items-center text-gray-400">
                        <small>© Copyright 2025</small>
                        <small>Verito Studio</small>
                    </div>
            </div>
        </footer>
    );
}

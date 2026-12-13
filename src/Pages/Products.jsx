import ResponsiveNavbar from "../Component/ResponsiveNavbar";
import {NavLink } from "react-router-dom";
import { SiFacebook, SiGit, SiGithub, SiGmail, SiTiktok, SiYoutube } from "react-icons/si";
import { FaLinkedinIn, FaLocationArrow, FaPhone, FaRegCopyright } from "react-icons/fa";
import { ArrowUpRight } from "lucide-react";
export default function Projects(){
    return(
        <>
            <section>
                <ResponsiveNavbar/>
                <section>

                <section className="px-5 md:px-10 lg:px-20 py-16 md:py-24">
                    <div className="relative max-w-4xl mx-auto overflow-hidden rounded-3xl border border-cyan-100 bg-white px-6 py-16 md:px-16 md:py-20 text-center shadow-[0_15px_50px_rgba(8,145,178,0.10)]">

                        {/* Background Decoration */}
                        <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-cyan-100/60 blur-3xl"></div>
                        <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-teal-100/50 blur-3xl"></div>

                        <div className="relative z-10 flex flex-col items-center">

                            {/* Status */}
                            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-4 py-2">
                                <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-500"></span>
                                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-700">
                                    Coming Soon
                                </span>
                            </div>

                            {/* Heading */}
                            <h1 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-4xl md:text-5xl">
                                Something New Is
                                <span className="block bg-gradient-to-r from-cyan-600 to-teal-500 bg-clip-text text-transparent">
                                    on the Way.
                                </span>
                            </h1>

                            {/* Description */}
                            <p className="mt-6 max-w-xl text-base leading-8 text-gray-500 md:text-lg">
                                I'm currently working on bringing new digital products to life.
                                Stay tuned for upcoming applications and innovative solutions
                                designed to make a difference.
                            </p>

                            {/* Bottom Detail */}
                            <div className="mt-9 flex items-center gap-2 text-sm font-medium text-gray-400">
                                <span className="h-px w-8 bg-cyan-200"></span>
                                <span>New experiences are in development</span>
                                <span className="h-px w-8 bg-cyan-200"></span>
                            </div>

                        </div>
                    </div>
                </section>


                </section>
                {/* Footer */}

                <footer className="relative isolate overflow-hidden bg-[#080F1E] text-slate-200 px-8 md:px-16 lg:px-32 pt-18 pb-6">
                    {/* Background glow effects */}
                    <div className="absolute -top-32 -right-20 -z-10 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />
                    <div className="absolute bottom-0 -left-20 -z-10 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />

                    {/* Top accent line */}
                    <div className="absolute top-0 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
                    {/* About and social media */}
                    <div>
                        <h2 className="text-2xl lg:text-3xl font-bold mb-5 text-white">
                        Sefatullah <span className="text-cyan-400">Wakilly.</span>
                        </h2>

                        <p className="text-slate-400 leading-relaxed text-sm">
                        I'm a Frontend Website and Web Application Developer in Balkh,
                        Afghanistan. I build fast, secure, and modern websites and web
                        applications for your company.
                        </p>

                        <div className="flex flex-wrap gap-4 mt-7">
                        <SiGit
                            size={22}
                            className="text-slate-400 hover:text-cyan-400 hover:scale-125 transition-all duration-300 cursor-pointer"
                        />
                        <SiGithub
                            size={22}
                            className="text-slate-400 hover:text-cyan-400 hover:scale-125 transition-all duration-300 cursor-pointer"
                        />
                        <FaLinkedinIn
                            size={22}
                            className="text-slate-400 hover:text-cyan-400 hover:scale-125 transition-all duration-300 cursor-pointer"
                        />
                        <SiFacebook
                            size={22}
                            className="text-slate-400 hover:text-cyan-400 hover:scale-125 transition-all duration-300 cursor-pointer"
                        />
                        <SiTiktok
                            size={22}
                            className="text-slate-400 hover:text-cyan-400 hover:scale-125 transition-all duration-300 cursor-pointer"
                        />
                        <SiYoutube
                            size={22}
                            className="text-slate-400 hover:text-cyan-400 hover:scale-125 transition-all duration-300 cursor-pointer"
                        />
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-bold text-lg text-white mb-5">Quick Links</h3>

                        <ul className="space-y-3 text-sm text-slate-400">
                        <li>
                            <NavLink
                            to="/"
                            className="group flex items-center gap-2 hover:text-cyan-400 hover:translate-x-1 transition-all duration-300"
                            >
                            Home
                            <ArrowUpRight
                                size={16}
                                className="text-cyan-400 opacity-0 group-hover:opacity-100 transition-all"
                            />
                            </NavLink>
                        </li>

                        <li>
                            <NavLink
                            to="/Services"
                            className="group flex items-center gap-2 hover:text-cyan-400 hover:translate-x-1 transition-all duration-300"
                            >
                            Services
                            <ArrowUpRight
                                size={16}
                                className="text-cyan-400 opacity-0 group-hover:opacity-100 transition-all"
                            />
                            </NavLink>
                        </li>

                        <li>
                            <NavLink
                            to="/About"
                            className="group flex items-center gap-2 hover:text-cyan-400 hover:translate-x-1 transition-all duration-300"
                            >
                            About
                            <ArrowUpRight
                                size={16}
                                className="text-cyan-400 opacity-0 group-hover:opacity-100 transition-all"
                            />
                            </NavLink>
                        </li>

                        <li>
                            <NavLink
                            to="/Portfolio"
                            className="group flex items-center gap-2 hover:text-cyan-400 hover:translate-x-1 transition-all duration-300"
                            >
                            Portfolio
                            <ArrowUpRight
                                size={16}
                                className="text-cyan-400 opacity-0 group-hover:opacity-100 transition-all"
                            />
                            </NavLink>
                        </li>

                        <li>
                            <NavLink
                            to="/Products"
                            className="group flex items-center gap-2 hover:text-cyan-400 hover:translate-x-1 transition-all duration-300"
                            >
                            Products
                            <ArrowUpRight
                                size={16}
                                className="text-cyan-400 opacity-0 group-hover:opacity-100 transition-all"
                            />
                            </NavLink>
                        </li>

                        <li>
                            <NavLink
                            to="/Blog"
                            className="group flex items-center gap-2 hover:text-cyan-400 hover:translate-x-1 transition-all duration-300"
                            >
                            Blog
                            <ArrowUpRight
                                size={16}
                                className="text-cyan-400 opacity-0 group-hover:opacity-100 transition-all"
                            />
                            </NavLink>
                        </li>
                        </ul>
                    </div>

                    {/* My Products */}
                    <div>
                        <h3 className="font-bold text-lg text-white mb-5">My Products</h3>

                        <ul className="space-y-3 text-sm text-slate-400">
                        <li>
                            <a
                            href="http://localhost:5175"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center gap-2 hover:text-cyan-400 transition-all"
                            >
                            EasyCount
                            <ArrowUpRight
                                size={16}
                                className="text-cyan-400 opacity-0 group-hover:opacity-100"
                            />
                            </a>
                        </li>

                        <li className="group flex items-center gap-2 hover:text-cyan-400 transition-all cursor-pointer">
                            MySelfPortfolio
                            <ArrowUpRight
                            size={16}
                            className="text-cyan-400 opacity-0 group-hover:opacity-100"
                            />
                        </li>

                        <li className="group flex items-center gap-2 hover:text-cyan-400 transition-all cursor-pointer">
                            Pharmacy System
                            <ArrowUpRight
                            size={16}
                            className="text-cyan-400 opacity-0 group-hover:opacity-100"
                            />
                        </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="font-bold text-lg text-white mb-5">Contact Me</h3>

                        <ul className="space-y-4 text-sm text-slate-400">
                        <li className="flex items-center gap-3 group hover:text-cyan-400 transition-all">
                            <SiGmail size={21} className="text-cyan-400 shrink-0" />
                            Contact@wakillysefatullah.com
                        </li>

                        <li className="flex items-center gap-3 group hover:text-cyan-400 transition-all">
                            <FaPhone size={20} className="text-cyan-400 shrink-0" />
                            +93 784 620 462
                        </li>

                        <li className="flex items-center gap-3 group hover:text-cyan-400 transition-all">
                            <FaLocationArrow size={20} className="text-cyan-400 shrink-0" />
                            Balkh, Afghanistan
                        </li>
                        </ul>
                    </div>
                    </div>

                    {/* Bottom Footer */}
                    <div className="border-t border-cyan-400/20 mt-14 pt-6 flex flex-col md:flex-row justify-between items-center gap-5 text-xs md:text-sm text-slate-500">
                    <p className="flex items-center gap-1 flex-wrap justify-center">
                        Copyright <FaRegCopyright size={13} />
                        2026{" "}
                        <span className="text-slate-300 font-medium">
                        Sefatullah Wakilly.
                        </span>
                    </p>

                    <div className="flex flex-wrap justify-center gap-6">
                        <a href="#" className="hover:text-cyan-400 transition-colors">
                        Terms of Service
                        </a>

                        <a href="#" className="hover:text-cyan-400 transition-colors">
                        Privacy Policy
                        </a>
                    </div>
                    </div>
                </footer>
            </section>


        </>
    )
}
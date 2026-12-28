import { FaLinkedinIn, FaLocationArrow, FaPhone, FaRegCopyright } from "react-icons/fa";
import ResponsiveNavbar from "../Component/ResponsiveNavbar";
import { SiFacebook, SiGit, SiGithub, SiGmail, SiTiktok, SiYoutube } from "react-icons/si";
import { ArrowUpRight } from "lucide-react";
import { NavLink } from "react-router-dom";
import Footer from "./Footer";
export default function Blog(){

    return(
        <>
            <section>
                <ResponsiveNavbar/>

                <section className="px-5 md:px-10 lg:px-20 py-20 md:py-28">
                    <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[28px] border border-gray-200/80 bg-white px-6 py-20 text-center shadow-[0_20px_60px_rgba(15,23,42,0.06)] md:px-16 md:py-24">

                        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(6,182,212,0.08),transparent_55%)]"></div>

                        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center">

                            <div className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-cyan-100 bg-cyan-50/70 px-4 py-2">
                                <span className="h-2 w-2 rounded-full bg-cyan-600 animate-pulse"></span>
                                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-700">
                                    Currently in Development
                                </span>
                            </div>

                            <h1 className="text-4xl font-bold leading-[1.15] tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
                                Building What's
                                <span className="mt-2 block bg-gradient-to-r from-cyan-600 to-teal-500 bg-clip-text text-transparent">
                                    Next.
                                </span>
                            </h1>

                            <p className="mt-7 max-w-2xl text-base leading-8 text-gray-500 md:text-lg">
                                I'm working on a collection of digital products designed to
                                solve real-world problems through thoughtful design and
                                innovative technology. New experiences are coming soon.
                            </p>

                            <div className="mt-10 flex items-center gap-3">
                                <span className="h-px w-10 bg-gray-200"></span>
                                <span className="text-xs font-medium tracking-wide text-gray-400">
                                    Stay tuned for what's coming
                                </span>
                                <span className="h-px w-10 bg-gray-200"></span>
                            </div>

                        </div>
                    </div>
                </section>

            </section>
             <Footer/>



        </>
    )
}
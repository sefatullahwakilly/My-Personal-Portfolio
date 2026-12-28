import ResponsiveNavbar from "../Component/ResponsiveNavbar";
import Footer from "./Footer";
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
                <Footer/>
            </section>


        </>
    )
}
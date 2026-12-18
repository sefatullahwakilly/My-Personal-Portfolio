
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Globe,
  Search,
  Server,
  Palette,
  CheckCircle2,
  BriefcaseBusiness,
  Sparkles,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import ResponsiveNavbar from "../Component/ResponsiveNavbar";
import { FaLinkedinIn, FaLocationArrow, FaPhone, FaRegCopyright } from "react-icons/fa";
import { SiFacebook, SiGit, SiGithub, SiGmail, SiTiktok, SiYoutube } from "react-icons/si";

export default function Services() {
  return (
    <main className="w-full overflow-hidden bg-white text-slate-900">
      <ResponsiveNavbar/>

      {/* ===================================== */}
      {/* HERO SECTION */}
      {/* ===================================== */}

      <section className="relative isolate overflow-hidden">

        {/* Background Effects */}
        <div className="absolute -top-40 -right-20 -z-10 h-96 w-96 rounded-full bg-cyan-500 blur-[120px]" />
        {/* <div className="absolute bottom-0 -left-20 -z-10 h-80 w-80 rounded-full bg-cyan-600/50 blur-[120px]" /> */}

        <div className="mx-auto grid min-h-[580px] max-w-7xl grid-cols-1 items-center gap-12 px-6 py-20 md:grid-cols-2 md:px-12 lg:px-16">

          {/* Hero Content */}
          <div className="space-y-6">

            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
              Professional Digital Solutions
            </span>

            <h1 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl xl:text-[52px]">
              Website Design & Development{" "}
              <span className="text-cyan-400">Services</span> in Kabul,
              Afghanistan
            </h1>

            <p className="max-w-xl text-base leading-8 text-slate-700">
              Looking to establish or grow your online presence? I provide
              professional website design and development services, helping
              individuals, startups, and businesses turn their ideas into
              modern, responsive, and functional websites. From domain
              registration and hosting setup to website development and SEO,
              I help bring your digital vision to life.
            </p>

            <div className="flex flex-wrap gap-4 pt-3">

              <a
                href="#services"
                className="group inline-flex items-center gap-3 rounded-lg bg-cyan-600 px-6 py-3 font-semibold text-[#080F1E] transition-all duration-300 hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/20"
              >
                Explore Services

                <ArrowUpRight
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

              <a
                href="#freelance"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-500 px-6 py-3 font-semibold  transition-all duration-300 hover:border-cyan-400 hover:text-cyan-400"
              >
                Work With Me
                <ArrowRight size={18} />
              </a>

            </div>

          </div>

          {/* Hero Image */}
          <div className="relative mx-auto w-full max-w-lg">

            <div className="absolute inset-0 rounded-3xl bg-cyan-500/20 blur-3xl" />

            <img
              src="/images/serWebDe.png"
              alt="Website design and development workspace"
              className="relative h-[320px] w-full rounded-2xl border border-cyan-400/20 object-cover shadow-2xl md:h-[420px]"
            />

            {/* Floating Information Card */}
            <div className="absolute -bottom-5 -left-3 flex items-center gap-3 rounded-xl border border-slate-700 bg-[#101C30] p-4 shadow-xl sm:-left-8">

              <div className="rounded-lg bg-cyan-400/10 p-3 text-cyan-400">
                <Code2 size={25} />
              </div>

              <div>
                <p className="font-bold text-white">
                  Modern Web Solutions
                </p>

                <p className="text-xs text-slate-400">
                  Designed for your business
                </p>
              </div>

            </div>

          </div>

        </div>
      </section>


      {/* ===================================== */}
      {/* FREELANCE INTRODUCTION */}
      {/* ===================================== */}

      <section id="freelance" className="px-5 py-20 md:py-24">

        <div className="mx-auto w-[90%] max-w-6xl rounded-3xl border border-cyan-100 bg-white px-6 py-12 text-center shadow-sm md:px-16 md:py-16">

          <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-cyan-600">
            <BriefcaseBusiness size={18} />
            Freelance Web Developer
          </span>

          <h2 className="mx-auto mt-5 max-w-3xl text-2xl font-bold leading-tight text-slate-900 md:text-4xl">
            Your Ideas Deserve a Professional{" "}
            <span className="text-cyan-600">
              Online Presence
            </span>
          </h2>

          <p className="mx-auto mt-2 max-w-3xl text-sm leading-6 text-left text-slate-600 md:text-base">
            Looking for professional <span className="font-semibold text-slate-800">website design in Afghanistan</span> or a reliable
            <span className="font-semibold text-slate-800"> website developer in Balkh</span>? I create modern, responsive, and
            <span className="font-semibold text-slate-800"> SEO-friendly websites and web applications</span> tailored to your business goals.
            From initial design to development, hosting setup, and ongoing maintenance, I provide complete web solutions.

            <br /><br />

            Whether you need a <span className="font-semibold text-slate-800">freelance website designer in Balkh</span> or prefer
            <span className="font-semibold text-slate-800"> remote website development</span>, I offer flexible collaboration,
            clear project milestones, reliable communication, and timely delivery.

            <br /><br />

            Looking for <span className="font-semibold text-slate-800">affordable website design in Balkh</span>?
            My goal is to deliver cost-effective solutions without compromising on design quality, performance,
            responsiveness, or essential SEO practices—helping your business establish a strong online presence.
          </p>

          {/* Service Navigation Buttons */}
          <div className="mt-9 flex flex-wrap justify-center gap-3">

            <a
              href="#website-design"
              className="inline-flex items-center gap-2 rounded-lg bg-[#080F1E] px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-cyan-600"
            >
              <Palette size={17} />
              Website Design
              <ArrowUpRight size={15} />
            </a>

            <a
              href="#seo-services"
              className="inline-flex items-center gap-2 rounded-lg border border-cyan-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-all duration-300 hover:border-cyan-500 hover:text-cyan-600"
            >
              <Search size={17} />
              SEO Services
              <ArrowUpRight size={15} />
            </a>

            <a
              href="#web-development"
              className="inline-flex items-center gap-2 rounded-lg border border-cyan-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-all duration-300 hover:border-cyan-500 hover:text-cyan-600"
            >
              <Code2 size={17} />
              Web Development
              <ArrowUpRight size={15} />
            </a>

          </div>

        </div>
      </section>


      {/* ===================================== */}
      {/* SERVICES INTRODUCTION */}
      {/* ===================================== */}

      <section
        id="services"
        className="bg-slate-50 px-6 py-20 md:px-12 lg:px-20"
      >

        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-14 max-w-2xl text-center">

            <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-cyan-600">
              <Sparkles size={17} />
              What I Offer
            </span>

            <h2 className="mt-4 text-3xl font-bold text-slate-900 md:text-4xl">
              Services That Build Your{" "}
              <span className="text-cyan-600">
                Digital Presence
              </span>
            </h2>

            <p className="mt-5 text-sm leading-8 text-slate-600 md:text-base">
              From getting your domain online to developing a complete website
              and improving its search visibility, explore the services I
              provide to help your business grow digitally.
            </p>

          </div>


          {/* ===================================== */}
          {/* SERVICE CARDS */}
          {/* ===================================== */}

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-2">


            {/* CARD 01 - DOMAIN REGISTRATION */}

            <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-cyan-300 hover:shadow-xl">

              <div className="relative h-60 overflow-hidden">

                <img
                  src="/images/domainRegistraion.png
                  "
                  alt="Domain Registration"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#080F1E]/70 to-transparent" />

                <span className="absolute left-5 top-5 rounded-lg border border-white/20 bg-[#080F1E]/80 px-3 py-2 text-sm font-bold text-cyan-300 backdrop-blur-md">
                  01
                </span>

                <div className="absolute bottom-5 right-5 rounded-xl bg-cyan-500 p-3 text-[#080F1E]">
                  <Globe size={25} />
                </div>

              </div>

              <div className="space-y-5 p-6 md:p-8">

                <h3 className="text-xl font-bold text-slate-900 transition-colors group-hover:text-cyan-600 md:text-2xl">
                  Domain Registration
                </h3>

                <p className="text-sm leading-7 text-slate-600">
                  Establish your online identity with the right domain name.
                  I help you choose, register, and configure a professional
                  domain that represents your brand and makes your business
                  easy to find online.
                </p>

                <div className="space-y-3 border-t border-slate-100 pt-5">

                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <CheckCircle2 size={17} className="shrink-0 text-cyan-500" />
                    Domain name selection
                  </div>

                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <CheckCircle2 size={17} className="shrink-0 text-cyan-500" />
                    Domain registration
                  </div>

                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <CheckCircle2 size={17} className="shrink-0 text-cyan-500" />
                    DNS configuration
                  </div>

                </div>

                <a
                  href="#contact"
                  className="group/link inline-flex items-center gap-2 pt-2 text-sm font-bold text-cyan-700 transition-colors hover:text-cyan-500"
                >
                  Discuss This Service

                  <ArrowUpRight
                    size={18}
                    className="transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
                  />
                </a>

              </div>
            </article>


            {/* CARD 02 - WEB HOSTING */}

            <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-cyan-300 hover:shadow-xl">

              <div className="relative h-60 overflow-hidden">

                <img
                  src="/images/hosting.png"
                  alt="Web Hosting Setup"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#080F1E]/70 to-transparent" />

                <span className="absolute left-5 top-5 rounded-lg border border-white/20 bg-[#080F1E]/80 px-3 py-2 text-sm font-bold text-cyan-300 backdrop-blur-md">
                  02
                </span>

                <div className="absolute bottom-5 right-5 rounded-xl bg-cyan-500 p-3 text-[#080F1E]">
                  <Server size={25} />
                </div>

              </div>

              <div className="space-y-5 p-6 md:p-8">

                <h3 className="text-xl font-bold text-slate-900 transition-colors group-hover:text-cyan-600 md:text-2xl">
                  Web Hosting Setup
                </h3>

                <p className="text-sm leading-7 text-slate-600">
                  Get your website online with reliable hosting solutions.
                  I assist with hosting selection, server configuration,
                  domain connection, and deployment to ensure your website
                  is accessible to visitors.
                </p>

                <div className="space-y-3 border-t border-slate-100 pt-5">

                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <CheckCircle2 size={17} className="shrink-0 text-cyan-500" />
                    Hosting configuration
                  </div>

                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <CheckCircle2 size={17} className="shrink-0 text-cyan-500" />
                    Domain connection
                  </div>

                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <CheckCircle2 size={17} className="shrink-0 text-cyan-500" />
                    Website deployment
                  </div>

                </div>

                <a
                  href="#contact"
                  className="group/link inline-flex items-center gap-2 pt-2 text-sm font-bold text-cyan-700 transition-colors hover:text-cyan-500"
                >
                  Discuss This Service

                  <ArrowUpRight
                    size={18}
                    className="transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
                  />
                </a>

              </div>
            </article>


            {/* CARD 03 - WEBSITE DESIGN & DEVELOPMENT */}

            <article
              id="website-design"
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-cyan-300 hover:shadow-xl"
            >

              <div className="relative h-60 overflow-hidden">

                <img
                  src="/images/de&dev.png"
                  alt="Website Design and Development"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#080F1E]/70 to-transparent" />

                <span className="absolute left-5 top-5 rounded-lg border border-white/20 bg-[#080F1E]/80 px-3 py-2 text-sm font-bold text-cyan-300 backdrop-blur-md">
                  03
                </span>

                <div className="absolute bottom-5 right-5 rounded-xl bg-cyan-500 p-3 text-[#080F1E]">
                  <Palette size={25} />
                </div>

              </div>

              <div className="space-y-5 p-6 md:p-8">

                <h3 className="text-xl font-bold text-slate-900 transition-colors group-hover:text-cyan-600 md:text-2xl">
                  Website Design & Development
                </h3>

                <p className="text-sm leading-7 text-slate-600">
                  Transform your ideas into modern, responsive, and
                  user-friendly websites. I build attractive digital
                  experiences with clean layouts, intuitive navigation,
                  and functionality tailored to your business goals.
                </p>

                <div className="space-y-3 border-t border-slate-100 pt-5">

                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <CheckCircle2 size={17} className="shrink-0 text-cyan-500" />
                    Responsive web design
                  </div>

                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <CheckCircle2 size={17} className="shrink-0 text-cyan-500" />
                    Modern user interfaces
                  </div>

                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <CheckCircle2 size={17} className="shrink-0 text-cyan-500" />
                    Frontend development
                  </div>

                </div>

                <a
                  href="#contact"
                  className="group/link inline-flex items-center gap-2 pt-2 text-sm font-bold text-cyan-700 transition-colors hover:text-cyan-500"
                >
                  Discuss This Service

                  <ArrowUpRight
                    size={18}
                    className="transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
                  />
                </a>

              </div>
            </article>


            {/* CARD 04 - SEO SERVICES */}

            <article
              id="seo-services"
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-cyan-300 hover:shadow-xl"
            >

              <div className="relative h-60 overflow-hidden">

                <img
                  src="/images/seo.png"
                  alt="SEO Services"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#080F1E]/70 to-transparent" />

                <span className="absolute left-5 top-5 rounded-lg border border-white/20 bg-[#080F1E]/80 px-3 py-2 text-sm font-bold text-cyan-300 backdrop-blur-md">
                  04
                </span>

                <div className="absolute bottom-5 right-5 rounded-xl bg-cyan-500 p-3 text-[#080F1E]">
                  <Search size={25} />
                </div>

              </div>

              <div className="space-y-5 p-6 md:p-8">

                <h3 className="text-xl font-bold text-slate-900 transition-colors group-hover:text-cyan-600 md:text-2xl">
                  SEO Services
                </h3>

                <p className="text-sm leading-7 text-slate-600">
                  Improve your website's visibility and help potential
                  customers discover your business. I focus on essential
                  SEO practices that improve website structure, content
                  accessibility, and search engine understanding.
                </p>

                <div className="space-y-3 border-t border-slate-100 pt-5">

                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <CheckCircle2 size={17} className="shrink-0 text-cyan-500" />
                    On-page SEO
                  </div>

                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <CheckCircle2 size={17} className="shrink-0 text-cyan-500" />
                    Technical SEO basics
                  </div>

                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <CheckCircle2 size={17} className="shrink-0 text-cyan-500" />
                    Search engine optimization
                  </div>

                </div>

                <a
                  href="#contact"
                  className="group/link inline-flex items-center gap-2 pt-2 text-sm font-bold text-cyan-700 transition-colors hover:text-cyan-500"
                >
                  Discuss This Service

                  <ArrowUpRight
                    size={18}
                    className="transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
                  />
                </a>

              </div>
            </article>

          </div>
        </div>
      </section>


      {/* ===================================== */}
      {/* FINAL CALL TO ACTION */}
      {/* ===================================== */}

      <section className="bg-white px-6 py-20 md:px-12">

        <div className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#080F1E] px-6 py-16 text-center text-white shadow-xl md:px-16 md:py-20">

          {/* Background Effects */}
          <div className="absolute -right-20 -top-32 -z-10 h-80 w-80 rounded-full bg-cyan-500/20 blur-[100px]" />
          <div className="absolute -bottom-32 -left-20 -z-10 h-80 w-80 rounded-full bg-blue-600/20 blur-[100px]" />

          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-300">
            <Sparkles size={16} />
            Let's Build Something Great
          </span>

          <h2 className="mx-auto mt-6 max-w-3xl text-3xl font-bold leading-tight md:text-4xl lg:text-5xl">
            Ready to Take Your Business{" "}
            <span className="text-cyan-400">
              Online?
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-slate-300 md:text-base">
            Whether you need a new website, a better online presence, or
            professional web development support, let's discuss your ideas
            and find the right digital solution for your business.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">

            <a
              href="/Contact"
              className="group inline-flex items-center gap-3 rounded-lg bg-cyan-500 px-7 py-3.5 font-bold text-[#080F1E] transition-all duration-300 hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/20"
            >
              Start Your Project

              <ArrowUpRight
                size={19}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-500 px-7 py-3.5 font-semibold text-white transition-all duration-300 hover:border-cyan-400 hover:text-cyan-400"
            >
              Explore Services
              <ArrowRight size={18} />
            </a>

          </div>

        </div>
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
    </main>
  );
}

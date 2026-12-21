import { ArrowUpRight, Download, Menu, MoveDownRight, X } from "lucide-react";
import {
  FaLinkedinIn,
  FaLocationArrow,
  FaPhone,
  FaRegCopyright,
} from "react-icons/fa";
import {
  SiFacebook,
  SiGit,
  SiGithub,
  SiGmail,
  SiTiktok,
  SiYoutube
} from "react-icons/si";
import { NavLink, Outlet } from "react-router-dom";
import Links from "../Component/Links";
import ResponsiveNavbar from "../Component/ResponsiveNavbar";

export default function Portfolio() {
  return(
    <>
      <ResponsiveNavbar/>
      <main className=" w-full">
        <section>
            <div className="grid grid-cols-1 bg-gradient-to-r from-cyan-800 to-cyan-600 md:grid-cols-2 gap-5 h-auto md:h-[400px] p-5 mx-auto px-10 md:px-30">
            <div className="space-y-5 p-6 ">
                <p className="px-5 py-1  text-sm md:text-md font-sans font-semibold bg-cyan-100 border-cyan-200 border-2 rounded-2xl inline">
                    Portfolio
                </p>
                <h1 className="text-2xl text-white md:text-3xl lg:text-4xl font-sans font-bold mt-4 md:mt-8">
                    Projects
                </h1>
                <p className="text-white">
                    Explore my collection of web development and software projects,
                    where I turn ideas into practical, user-friendly digital experiences.
                    Each project reflects my passion for clean code, modern design,
                    and building responsive applications with the latest web technologies.
                </p>
                <div className="flex gap-x-4 relative bg-amber-200">
                    <div className="absolute z-40 border rounded-full hover:scale-110 duration-300">
                      <img src="images/seconddesinging.png" className="size-8 rounded-full" alt="" />
                    </div>
                    <div className="absolute left-7 border z-30 rounded-full hover:scale-110 duration-300">
                      <img src="images/present.jpg" className=" size-8 rounded-full" alt="" />
                    </div>
                    <div className="absolute left-13  z-20 border rounded-full hover:scale-110 duration-300">
                      <img src="images/pharmacyManagement.png" className="size-8 rounded-full" alt="" />
                    </div>
                    <div className="absolute left-20 z-10 border rounded-full hover:scale-110 duration-300">
                      <img src="images/domainRegistraion.png" className="size-8 rounded-full" alt="" />
                    </div>
                </div>
            </div>
                <div className="relative flex flex-col md:flex-row gap-4 bg-linear-to-bl place-content-center place-items-center">
                    <img
                    src="/images/ProjectPageHeroImage.png"
                    className="w-full] rounded-2xl hidden md:block xl:hidden"
                    />
                    <img src="images/EasyCount.png"
                    className="w-2/3 shadow-2xl bottom-10 top-16 right-0 hidden xl:block hover:w-full duration-500
                     -rotate-45 border-0 absolute hover:z-20 hover:rotate-0 hover:rounded-lg hover:h-full hover:top-0
                     w-[330px] h-[150px] rounded-r-full" alt="" />

                    <img src="images/webDesignAsProject.png"
                     className="w-2/3 shadow-2xl bottom-10 top-16 right-30 hover:right-0 -rotate-45 border absolute
                     hidden xl:block hover:w-full duration-500
                     -rotate-45 border-0 absolute hover:z-30 hover:rotate-0 hover:rounded-lg hover:h-full hover:top-0
                     w-[330px] h-[150px] rounded-r-full" />

                     <img src="images/myPortfolio.png"
                     className="w-2/3 shadow-2xl bottom-10 top-16 right-60 hover:right-0 -rotate-45 border absolute
                     hidden xl:block hover:w-full duration-500
                     -rotate-45 border-0  absolute hover:z-30 hover:rotate-0 hover:rounded-lg hover:h-full hover:top-0
                     w-[330px] h-[150px] rounded-r-full" />

                </div>
            </div>
        </section>
        <div className="mt-15">
          <Links/>
          <div>
            <Outlet/>
          </div>

        </div>
      </main>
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
    </>
  );
}

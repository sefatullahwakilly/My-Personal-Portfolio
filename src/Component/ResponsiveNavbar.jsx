
import { useState } from "react";
import { Menu, X, Download, ArrowUpRight, Layout, Code2, LayoutDashboard, BookDownIcon, MoveDown, Move3D, Move3d, MoveDownIcon, MoveDownRight, Route } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Si99Designs, SiApplenews, SiAppsignal, SiB4X, SiBox, SiBoxysvg, SiDevbox, SiOnlyoffice } from "react-icons/si";
import { FaAccessibleIcon, FaAppStore, FaLess, FaMobile } from "react-icons/fa";
import ServicesDropdown from "./ServicesDropdown";
import WebDev from "../Pages/WebDev";

export default function ResponsiveNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const location = useLocation();
  const pageColors = {
      "/": "bg-white",
      "/Services": "bg-cyan-100",
      "/About": ` bg-cyan-50 `,
      "/Projects": "bg-gray-100",
      "/Skills": "bg-slate-50",
      "/Contact": "bg-yellow-50",
  };

  const navbarColor = pageColors[location.pathname] || "bg-white";
  const closeMenu = () => setMenuOpen(false);
  return (
    <header className={`sticky top-0 z-50 w-full border-b border-gray-400 backdrop-blur-xl
     transition-all duration-300 ${navbarColor}`}>
      {/* <nav className="mx-auto flex max-w-[1600px] items-center justify-between px-5 py-4 md:px-10 lg:px-14"> */}
      <nav
    className="mx-auto flex max-w-[1600px] items-center justify-between px-5 py-4 md:px-10 lg:px-14 w-full">
        {/* Logo */}
        <Link to={'/'} className="flex items-center gap-3"
          onClick={closeMenu}>

          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-900 text-xl font-bold text-white shadow-md">
            SW
          </div>

          <div>
            <h1 className="text-lg font-bold tracking-tight text-gray-900 md:text-2xl">
              Sefatullah
              <span className="text-cyan-700"> Wakilly</span>
            </h1>

            <p className="text-xs tracking-widest text-gray-500">
              FRONTEND DEVELOPER
            </p>
          </div>
        </Link>

        {/* Desktop Navigation  */}
        <ul className="hidden items-center gap-7 lg:flex xl:gap-9">

            <Link to={'/'} className="group relative text-[15px] font-semibold text-gray-700 transition hover:text-cyan-700">
                Home
            </Link>
            <div className="flex gap-4 items-center group relative text-[15px] font-semibold text-gray-700 transition hover:text-cyan-700">
                <MoveDownRight className="size-5 opacity-0 group-hover:opacity-100 duration-300 group-hover:translate-y-1.5 group-hover:translate-x-1.5"/>
                Services
                <ServicesDropdown/>

            </div>
            {/* <p>
              <Link to="/WebDev" element={<WebDev/>}>WebDev</Link>
            </p> */}

            <Link to={'/About'} className="group relative text-[15px] font-semibold text-gray-700 transition hover:text-cyan-700">
                About
            </Link>
            <Link to={'/Portfolio'} className="group relative text-[15px] font-semibold text-gray-700 transition hover:text-cyan-700">
                Portfolio
            </Link>
            <Link to={'/Products'} className="group relative text-[15px] font-semibold text-gray-700 transition hover:text-cyan-700">
                Products
            </Link>
            <Link to={'/Blog'} className="group relative text-[15px] font-semibold text-gray-700 transition hover:text-cyan-700">
                Blog
            </Link>

        </ul>

        {/* Desktop Buttons */}
        <div className="hidden items-center gap-3 lg:flex">

          <Link
            to={'/Contact'}
            className="group flex items-center gap-2 rounded-full bg-cyan-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-950"
          >
            Contact Me
            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>

          <Link
            to="/Sefatullah-Wakilly-CV.pdf"
            download
            className="flex items-center gap-2 rounded-full border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-800 transition hover:border-cyan-700 hover:text-cyan-700"
          >
            <Download size={16} />
            Download CV
          </Link>

        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2 text-gray-800 transition hover:bg-gray-100 lg:hidden"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={27} /> : <Menu size={27} />}
        </button>

      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="border-t border-gray-100 bg-white px-6 py-6 shadow-xl lg:hidden">

          <ul className="flex flex-col gap-5">
            <Link
                  to={'/'}
                  onClick={closeMenu}
                  className="block font-semibold text-gray-700 transition hover:translate-x-1 hover:text-cyan-700"
                >
                    Home
            </Link>
            <Link
                  to={'/Services'}
                  onClick={closeMenu}
                  className="block font-semibold text-gray-700 transition hover:translate-x-1 hover:text-cyan-700"
                >
                    Services
            </Link>
            <Link
                  to={'/About'}
                  onClick={closeMenu}
                  className="block font-semibold text-gray-700 transition hover:translate-x-1 hover:text-cyan-700"
                >
                    About
            </Link>
            <Link
                  to={'/Portfolio'}
                  onClick={closeMenu}
                  className="block font-semibold text-gray-700 transition hover:translate-x-1 hover:text-cyan-700"
                >
                    Portfolio
            </Link>
            <Link
                  to={'/Products'}
                  onClick={closeMenu}
                  className="block font-semibold text-gray-700 transition hover:translate-x-1 hover:text-cyan-700"
                >
                    Products
            </Link>
            <Link
                  to={'/Blog'}
                  onClick={closeMenu}
                  className="block font-semibold text-gray-700 transition hover:translate-x-1 hover:text-cyan-700"
                >
                    Blog
            </Link>



          </ul>

          <div className="mt-6 flex flex-col gap-3 border-t border-gray-100 pt-5">

            <Link
              to="/Contact"
              onClick={closeMenu}
              className="flex items-center justify-center gap-2 rounded-full bg-cyan-800 py-3 font-semibold text-white hover:bg-cyan-950"
            >
              Contact Me
              <ArrowUpRight size={18} />
            </Link>

            <Link
              to="/Sefatullah-Wakilly-CV.pdf"
              download
              onClick={closeMenu}
              className="flex items-center justify-center gap-2 rounded-full border border-gray-300 py-3 font-semibold text-gray-800 hover:border-cyan-700 hover:text-cyan-700"
            >
              <Download size={17} />
              Download CV
            </Link>

          </div>
        </div>
      )}

    </header>
  );
}

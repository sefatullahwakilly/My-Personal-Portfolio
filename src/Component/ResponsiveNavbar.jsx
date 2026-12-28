
// import {
//   ArrowUpRight,
//   Download,
//   Menu,
//   MoveDownRight,
//   X,
// } from "lucide-react";
// import { useState } from "react";

// import { Link, useLocation } from "react-router-dom";

// export default function ResponsiveNavbar() {
//   const [menuOpen, setMenuOpen] = useState(false);

//   const location = useLocation();

//   const pageColors = {
//     "/": "bg-white",
//     "/Pages/WebDev": "bg-white",
//     "/Pages/WebDesign": "bg-white",
//     "/about": "bg-cyan-50",
//     "/Portfolio": "bg-white",
//   };

//   const navbarColor = pageColors[location.pathname] || "bg-white";

//   const closeMenu = () => setMenuOpen(false);

//   return (
//     <header
//       className={`relative z-50 w-full border-b border-gray-400 backdrop-blur-xl transition-all duration-300 ${navbarColor}`}
//     >
//       <nav className="mx-auto flex max-w-[1600px] items-center justify-between px-5 py-4 md:px-10 lg:px-14 w-full">

//         {/* Logo */}
//         <Link
//           to="/"
//           className="flex items-center gap-3"
//           onClick={closeMenu}
//         >
//           <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-900 text-xl font-bold text-white shadow-md">
//             SW
//           </div>

//           <div>
//             <h1 className="text-lg font-bold tracking-tight text-gray-900 md:text-2xl">
//               Sefatullah
//               <span className="text-cyan-700"> Wakilly</span>
//             </h1>

//             <p className="text-xs tracking-widest text-gray-500">
//               FRONTEND DEVELOPER
//             </p>
//           </div>
//         </Link>

//         {/* Desktop Navigation */}
//         <ul className="hidden items-center gap-7 lg:flex xl:gap-9">

//           <li>
//             <Link
//               to="/"
//               className="text-[15px] font-semibold text-gray-700 transition hover:text-cyan-700"
//             >
//               Home
//             </Link>
//           </li>

//           {/* Services Dropdown */}
//           <li className="relative group">
//             <div className="flex gap-3 items-center text-[15px] font-semibold text-gray-700 transition hover:text-cyan-700 cursor-pointer">
//               <MoveDownRight className="size-5 opacity-0 group-hover:opacity-100 duration-300 group-hover:translate-y-1.5 group-hover:translate-x-1.5" />
//               Services
//             </div>

//             <div className="absolute h-70 top-full opacity-0
//              group-hover:opacity-100 scale-y-0 group-hover:scale-y-100 origin-top duration-200 pt-4 z-10">
//               <div className="bg-olive-100 shadow-2xl border flex gap-5 rounded-xl divide-x-2 p-4 space-y-4">
//                 <Link
//                   to="/Pages/WebDev"
//                   className="block text-nowrap shadow hover:shadow-2xl duration-300
//                   px-7 py-1 rounded-lg text-md lg:text-lg hover:text-cyan-700"
//                 >
//                   Web Development
//                 </Link>

//                 <Link
//                   to="/Pages/WebDesign"
//                   className="block text-nowrap shadow hover:shadow-2xl duration-300
//                   px-7 py-1 rounded-lg text-md lg:text-lg hover:text-cyan-700"
//                 >
//                   Web Design
//                 </Link>
//                 <Link
//                   to="/Pages/Services"
//                   className="block text-nowrap shadow hover:shadow-2xl duration-300
//                   px-7 py-1 rounded-lg text-md lg:text-lg hover:text-cyan-700"
//                 >
//                   Services
//                 </Link>
//               </div>
//             </div>
//           </li>

//           <li>
//             <Link
//               to="/about"
//               className="text-[15px] font-semibold text-gray-700 transition hover:text-cyan-700"
//             >
//               About
//             </Link>
//           </li>

//           <li>
//             <Link
//               to="/Portfolio"
//               className="text-[15px] font-semibold text-gray-700 transition hover:text-cyan-700"
//             >
//               Portfolio
//             </Link>
//           </li>

//           <li>
//             <Link
//               to="/Products"
//               className="text-[15px] font-semibold text-gray-700 transition hover:text-cyan-700"
//             >
//               Products
//             </Link>
//           </li>

//           <li>
//             <Link
//               to="/Blog"
//               className="text-[15px] font-semibold text-gray-700 transition hover:text-cyan-700"
//             >
//               Blog
//             </Link>
//           </li>
//         </ul>

//         {/* Desktop Buttons */}
//         <div className="hidden items-center gap-3 lg:flex">
//           <Link
//             to="/ContactPage"
//             className="group flex items-center gap-2 rounded-full bg-cyan-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-950"
//           >
//             Contact Me
//             <ArrowUpRight
//               size={17}
//               className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
//             />
//           </Link>

//           <a
//             href="/public/Sefatullah_Wakilly_CV.pdf"
//             download="Sefatullah_Wakilly_CV.pdf"
//             className="flex items-center gap-2 rounded-full border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-800 transition hover:border-cyan-700 hover:text-cyan-700"
//           >
//             <Download size={16} />
//             Download CV
//           </a>

//         {/* Mobile Menu Button */}
//         <button
//           onClick={() => setMenuOpen(!menuOpen)}
//           className="rounded-lg p-2 text-gray-800 transition hover:bg-gray-100 lg:hidden"
//           aria-label="Toggle navigation"
//           aria-expanded={menuOpen}
//         >
//           {menuOpen ? <X size={27} /> : <Menu size={27} />}
//         </button>
//         </div>
//       </nav>

//       {/* Mobile Navigation */}
//       {menuOpen && (
//         <div className="border-t border-gray-100 bg-white px-6 py-6 shadow-xl lg:hidden">
//           <ul className="flex flex-col gap-5">

//             <li>
//               <Link to="/" onClick={closeMenu} className="font-semibold text-gray-700">
//                 Home
//               </Link>
//             </li>

//             <li className="space-y-3">
//               <p className="font-semibold text-gray-700">
//                 Services
//               </p>

//               <Link
//                 to="/Pages/WebDev"
//                 onClick={closeMenu}
//                 className="block pl-4 text-gray-600 hover:text-cyan-700"
//               >
//                 Web Development
//               </Link>

//               <Link
//                 to="/Pages/WebDesign"
//                 onClick={closeMenu}
//                 className="block pl-4 text-gray-600 hover:text-cyan-700"
//               >
//                 Web Design
//               </Link>
//               <Link
//                 to="/Pages/Services"
//                 onClick={closeMenu}
//                 className="block pl-4 text-gray-600 hover:text-cyan-700"
//               >
//                 Services
//               </Link>
//             </li>

//             <li>
//               <Link to="/about" onClick={closeMenu} className="font-semibold text-gray-700">
//                 About
//               </Link>
//             </li>

//             <li>
//               <Link to="/Portfolio" onClick={closeMenu} className="font-semibold text-gray-700">
//                 Portfolio
//               </Link>
//             </li>

//             <li>
//               <Link to="/Products" onClick={closeMenu} className="font-semibold text-gray-700">
//                 Products
//               </Link>
//             </li>

//             <li>
//               <Link to="/Blog" onClick={closeMenu} className="font-semibold text-gray-700">
//                 Blog
//               </Link>
//             </li>

//           </ul>

//           <div className="mt-6 flex flex-col gap-3 border-t border-gray-100 pt-5">

//             <Link
//               to="/ContactPage"
//               onClick={closeMenu}
//               className="flex items-center justify-center gap-2 rounded-full bg-cyan-800 py-3 font-semibold text-white hover:bg-cyan-950"
//             >
//               Contact Me
//               <ArrowUpRight size={18} />
//             </Link>

//             <Link
//               to="/MyCB.pdf"
//               download
//               onClick={closeMenu}
//               className="flex items-center justify-center gap-2 rounded-full border border-gray-300 py-3 font-semibold text-gray-800 hover:border-cyan-700 hover:text-cyan-700"
//             >
//               <Download size={17} />
//               Download CV
//             </Link>

//           </div>
//         </div>
//       )}
//     </header>
//   );
// }




import {
  ArrowUpRight,
  Download,
  Menu,
  MoveDownRight,
  X,
} from "lucide-react";
import { useState } from "react";

import { Link, useLocation } from "react-router-dom";

export default function ResponsiveNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const location = useLocation();

  const pageColors = {
    "/": "bg-white",
    "/Pages/WebDev": "bg-white",
    "/Pages/WebDesign": "bg-white",
    "/about": "bg-cyan-50",
    "/Portfolio": "bg-white",
  };

  const navbarColor = pageColors[location.pathname] || "bg-white";

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`relative z-50 w-full border-b border-gray-400 backdrop-blur-xl transition-all duration-300 ${navbarColor}`}
    >
      <nav className="mx-auto flex max-w-[1600px] items-center justify-between px-5 py-4 md:px-10 lg:px-14 w-full">

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-3"
          onClick={closeMenu}
        >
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

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-7 lg:flex xl:gap-9">

          <li>
            <Link
              to="/"
              className="text-[15px] font-semibold text-gray-700 transition hover:text-cyan-700"
            >
              Home
            </Link>
          </li>

          {/* Services Dropdown */}
          <li className="relative group">
            <div className="flex gap-3 items-center text-[15px] font-semibold text-gray-700 transition hover:text-cyan-700 cursor-pointer">
              <MoveDownRight className="size-5 opacity-0 group-hover:opacity-100 duration-300 group-hover:translate-y-1.5 group-hover:translate-x-1.5" />
              Services
            </div>

            <div className="absolute h-70 top-full opacity-0 group-hover:opacity-100 scale-y-0 group-hover:scale-y-100 origin-top duration-200 pt-4 z-10">
              <div className="bg-olive-100 shadow-2xl border flex gap-5 rounded-xl divide-x-2 p-4 space-y-4">
                <Link
                  to="/Pages/WebDev"
                  className="block text-nowrap shadow hover:shadow-2xl duration-300 px-7 py-1 rounded-lg text-md lg:text-lg hover:text-cyan-700"
                >
                  Web Development
                </Link>

                <Link
                  to="/Pages/WebDesign"
                  className="block text-nowrap shadow hover:shadow-2xl duration-300 px-7 py-1 rounded-lg text-md lg:text-lg hover:text-cyan-700"
                >
                  Web Design
                </Link>

                <Link
                  to="/Pages/Services"
                  className="block text-nowrap shadow hover:shadow-2xl duration-300 px-7 py-1 rounded-lg text-md lg:text-lg hover:text-cyan-700"
                >
                  Services
                </Link>
              </div>
            </div>
          </li>

          <li>
            <Link
              to="/about"
              className="text-[15px] font-semibold text-gray-700 transition hover:text-cyan-700"
            >
              About
            </Link>
          </li>

          <li>
            <Link
              to="/Portfolio"
              className="text-[15px] font-semibold text-gray-700 transition hover:text-cyan-700"
            >
              Portfolio
            </Link>
          </li>

          <li>
            <Link
              to="/Products"
              className="text-[15px] font-semibold text-gray-700 transition hover:text-cyan-700"
            >
              Products
            </Link>
          </li>

          <li>
            <Link
              to="/Blog"
              className="text-[15px] font-semibold text-gray-700 transition hover:text-cyan-700"
            >
              Blog
            </Link>
          </li>
        </ul>

        {/* Desktop Buttons */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/ContactPage"
            className="group flex items-center gap-2 rounded-full bg-cyan-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-950"
          >
            Contact Me
            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>

          <a
            href="/Sefatullah_Wakilly_CV.pdf"
            download="Sefatullah_Wakilly_CV.pdf"
            className="flex items-center gap-2 rounded-full border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-800 transition hover:border-cyan-700 hover:text-cyan-700"
          >
            <Download size={16} />
            Download CV
          </a>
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

            <li>
              <Link to="/" onClick={closeMenu} className="font-semibold text-gray-700">
                Home
              </Link>
            </li>

            <li className="space-y-3">
              <p className="font-semibold text-gray-700">Services</p>

              <Link to="/Pages/WebDev" onClick={closeMenu} className="block pl-4 text-gray-600 hover:text-cyan-700">
                Web Development
              </Link>

              <Link to="/Pages/WebDesign" onClick={closeMenu} className="block pl-4 text-gray-600 hover:text-cyan-700">
                Web Design
              </Link>

              <Link to="/Pages/Services" onClick={closeMenu} className="block pl-4 text-gray-600 hover:text-cyan-700">
                Services
              </Link>
            </li>

            <li>
              <Link to="/about" onClick={closeMenu} className="font-semibold text-gray-700">
                About
              </Link>
            </li>

            <li>
              <Link to="/Portfolio" onClick={closeMenu} className="font-semibold text-gray-700">
                Portfolio
              </Link>
            </li>

            <li>
              <Link to="/Products" onClick={closeMenu} className="font-semibold text-gray-700">
                Products
              </Link>
            </li>

            <li>
              <Link to="/Blog" onClick={closeMenu} className="font-semibold text-gray-700">
                Blog
              </Link>
            </li>
          </ul>

          <div className="mt-6 flex flex-col gap-3 border-t border-gray-100 pt-5">

            <Link
              to="/ContactPage"
              onClick={closeMenu}
              className="flex items-center justify-center gap-2 rounded-full bg-cyan-800 py-3 font-semibold text-white hover:bg-cyan-950"
            >
              Contact Me
              <ArrowUpRight size={18} />
            </Link>

            <Link
              to="/MyCB.pdf"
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

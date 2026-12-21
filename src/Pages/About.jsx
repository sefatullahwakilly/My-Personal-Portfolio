import { ArrowRight, BriefcaseBusiness, LayoutDashboardIcon, Send } from "lucide-react";
import {
  FaCss3Alt,
  FaHtml5,
  FaJs,
  FaReact,
  FaRegComment,
} from "react-icons/fa";
import {
  SiFigma,
  SiGit,
  SiGithub,
  SiNpm,
  SiTailwindcss,
  SiVite,
} from "react-icons/si";
import { Link, Outlet } from "react-router-dom";
import ResponsiveNavbar from "../Component/ResponsiveNavbar";
import ReviewSection from "../Component/ReviewSection";
import Footer from "./Footer";
export default function About() {
  return (
    <>
      <section className="">
        <>
          {/* Navbar - outside the About section */}
          <ResponsiveNavbar />

          {/* About Hero Section */}
          <section className="">
            <div className="py-5 min-h-[360px] border-cyan-100 border-b-2 w-full grid md:grid-cols-2 gap-10 px-8 md:px-32">
              <div>
                <button className="px-5 py-3 rounded-2xl font-bold border-cyan-300 border bg-cyan-200/50 my-4 shadow-2xl">
                  About
                </button>

                <h1
                  className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold mb-3 my-6 pl-5"
                  color="#0F172A"
                >
                  Sefatullah Wakilly
                </h1>

                <p className="font-serif text-justify pl-2 sm:pl-4 pb-3 text-sm sm:text-base lg:text-lg">

                  As-salamu alaykum! (Hi) 👋 I'm Sefatullah Wakilly, a Frontend
                  Developer and Software Engineering student at Balkh
                  University, Afghanistan. I enjoy building modern, responsive,
                  and user-friendly web interfaces using HTML, CSS, JavaScript,
                  React.js, and Tailwind CSS. I'm continuously improving my
                  development skills through practical projects, learning new
                  technologies, and exploring creative ways to solve real-world
                  problems. My goal is to become a skilled software developer
                  and build meaningful digital experiences that make people's
                  lives easier.
                </p>
              </div>

              <div className="relative flex place-content-center place-items-center">
                <img
                  src="images/removedbg.png"
                  className="w-[520px] z-10 max-h-[450px] rounded-2xl mask-r-from-90% mask-t-from-95% mask-l-from-80%"
                  alt="Sefatullah Wakilly"
                />
              </div>
            </div>
          </section>
        </>
        <div className="py-5 h-screen group mt-64 md:mt-24 place-items-center place-content-center  lg:mt-14 w-full grid md:grid-cols-2 gap-y-10 px-8 md:px-32">
          <div className="flex flex-col gap-y-2 gap-y-2 xl:gap-y-4 ">
            <p className="text-lg md:text-2xl lg:text-3xl font-bold ">About</p>

            <p className="text-xs md:text-sm lg:text-lg font-sans font-semibold opacity-60">
              I design and build modern, fast, and secure websites and web apps.
              I enjoy turning complex problems into simple, beautiful and
              intuitive experiences.
            </p>
            <p className="text-xs md:text-sm lg:text-lg font-sans font-semibold opacity-60">
              My stack includes Figma, Javascript, React.js, Tailwind/Bootstrap.
              And i also consider security and performance optimization.
            </p>
            <p className="text-xs md:text-sm lg:text-lg font-sans font-semibold opacity-60">
              Beyond writing code, I prioritize clear communication, thoughtful
              planning, and predictable delivery. I care deeply about
              performance, accessibility, and long‑term maintainability so your
              product is fast, usable, and easy to evolve.
            </p>
            <p className="text-xs md:text-sm lg:text-lg font-sans font-semibold opacity-60">
              Whether you need a new website, a custom web application, or
              improvements to an existing product, I can take your idea from
              concept to launch and provide ongoing support as you grow.
            </p>
            <div className=" flex gap-5">
              <Link to="/Portfolio" className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-600 to-teal-600 px-6 py-3 font-semibold text-white">
                  <BriefcaseBusiness size={20} strokeWidth={2.5} />
                  View Portfolio
              </Link>
              <Link to='/Services' className="border cursor-pointer px-8 py-2 items-center font-semibold flex gap-2 rounded-xl hover:bg-cyan-700 duration-500 hover:text-white">
                <LayoutDashboardIcon size={15} />
                Services
              </Link>
            </div>
          </div>
          <div className=" overflow-hidden">
            <img
              src="public/images/present.jpg"
              className="w-[540px] h-[530px] rounded-3xl  group-hover:scale-125 duration-1000"
              alt="image reference is invalid"
            />
          </div>
        </div>
        {/* Languages and tools i use  */}
        <div className="items-center content-center px-8 md:px-32 mt-72 md:mt-30 ">
          <div className="mt-5">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-center">
              Languages And Tools I Use
            </h1>

            <div className="grid grid-cols-2 mt-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-5 ">
              <div className="w-full flex flex-col items-center min-w-0 bg-olive-100 border border-cyan-200/60 hover:scale-105 duration-500 rounded-lg shadow-2xl p-4 sm:p-5">
                <FaHtml5 size={35} color="#E34F26" className=" mb-3" />
                <p className="text-base sm:text-lg font-bold text-center break-words">
                  HTML5
                </p>
              </div>

              <div className="w-full flex flex-col items-center min-w-0 bg-olive-100 border border-cyan-200/60 hover:scale-105 duration-500 rounded-lg shadow-2xl p-4 sm:p-5">
                <FaCss3Alt size={35} color="#1572B6" className=" mb-3" />
                <p className="text-base sm:text-lg font-bold text-center break-words">
                  CSS3
                </p>
              </div>

              <div className="w-full flex flex-col items-center min-w-0 bg-olive-100 border border-cyan-200/60 hover:scale-105 duration-500 rounded-lg shadow-2xl p-4 sm:p-5">
                <FaJs size={35} color="#F7DF1E" className=" mb-3" />
                <p className="text-base sm:text-lg font-bold text-center break-words">
                  JavaScript
                </p>
              </div>

              <div className="w-full flex flex-col items-center min-w-0 bg-olive-100 border border-cyan-200/60 hover:scale-105 duration-500 rounded-lg shadow-2xl p-4 sm:p-5">
                <FaReact size={35} color="#61DAFB" className=" mb-3" />
                <p className="text-base sm:text-lg font-bold text-center break-words">
                  React.js
                </p>
              </div>

              <div className="w-full flex flex-col items-center min-w-0 bg-olive-100 border border-cyan-200/60 hover:scale-105 duration-500 rounded-lg shadow-2xl p-4 sm:p-5">
                <SiTailwindcss size={35} color="#06B6D4" className=" mb-3" />
                <p className="text-base sm:text-lg font-bold text-center break-words">
                  Tailwind CSS
                </p>
              </div>

              <div className="w-full flex flex-col items-center min-w-0 bg-olive-100 border border-cyan-200/60 hover:scale-105 duration-500 rounded-lg shadow-2xl p-4 sm:p-5">
                <SiGit size={35} color="#F05032" className=" mb-3" />
                <p className="text-base sm:text-lg font-bold text-center break-words">
                  Git
                </p>
              </div>

              <div className="w-full flex flex-col items-center min-w-0 bg-olive-100 border border-cyan-200/60 hover:scale-105 duration-500 rounded-lg shadow-2xl p-4 sm:p-5">
                <SiGithub size={35} color="#181717" className=" mb-3" />
                <p className="text-base sm:text-lg font-bold text-center break-words">
                  GitHub
                </p>
              </div>

              <div className="w-full flex flex-col items-center min-w-0 bg-olive-100 border border-cyan-200/60 hover:scale-105 duration-500 rounded-lg shadow-2xl p-4 sm:p-5">
                <SiVite size={35} color="#646CFF" className="mb-3" />
                <p className="text-base sm:text-lg font-bold text-center break-words">
                  Vite
                </p>
              </div>

              <div className="w-full flex flex-col items-center min-w-0 bg-olive-100 border border-cyan-200/60 hover:scale-105 duration-500 rounded-lg shadow-2xl p-4 sm:p-5">
                <SiNpm size={35} color="#646CFF" className=" mb-3" />
                <p className="text-base sm:text-lg font-bold text-center break-words">
                  NPM
                </p>
              </div>

              <div className="w-full flex flex-col items-center min-w-0 bg-olive-100 border border-cyan-200/60 hover:scale-105 duration-500 rounded-lg shadow-2xl p-4 sm:p-5">
                <SiFigma size={35} color="#646CFF" className=" mb-3" />
                <p className="text-base sm:text-lg font-bold text-center break-words">
                  Figma
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* work experiences  */}
        <section className="px-8 md:px-32 mt-20 md:mt-24 lg:mt-30 ">
          <div>
            <button className="bg-cyan-100 border-2 border-cyan-300/70 px-5 py-2 text-xs md:text-sm opacity-80 rounded-full font-bold text-center">
              Work Experience
            </button>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold font-sans mt-2 md:mt-3">
              Experience
            </h1>
            <p className="font-bold my-3">
              I worked on practical projects with myself
            </p>
            <div className="grid grid-cols-1  gap-y-6 border-l-2 border-cyan-400/30  pl-0 md:pl-7">
              {/* EasyCount  */}
              <div className="flex flex-col md:flex-row gap-5 max-h-[200px] my-2">
                {/* contents  */}
                <div className="flex-2 hover:shadow-2xl duration-700 border-2 border-cyan-100/75 p-4 rounded-2xl">
                  <p
                    className="inline-block bg-cyan-300 border-cyan-500  w-4 h-4 shadow-2xl  rounded-full
                                md:-ml-13 -ml-6 absolute blur-xs  -mt-5"
                  ></p>

                  <div className="flex justify-between">
                    <h1 className="text-lg md:text-2xl lg:text-3xl font-bold font-sans p-2">
                      EasyCount
                    </h1>
                    <p>Oct 2026 present</p>
                  </div>
                  <li className=" opacity-95 list-disc list-inside">
                    Front-end development using HTML, Tailwind CSS, React.js
                  </li>
                  <li className=" opacity-95 list-disc list-inside">
                    Backend Development with Spring-boot, java,
                    PostgreSQL(Teamate)
                  </li>
                  <li className=" opacity-95 list-disc list-inside">
                    UI/UX Design & Prototyping in Figma
                  </li>
                  <li className=" opacity-95 list-disc list-inside">
                    Git & GitHub Collaboration
                  </li>
                </div>
                {/* images  */}
                <div className="flex-1 max-h-[200px]">
                  <img
                    src="images/present.jpg"
                    className="h-[200px] w-[340px] rounded-xl "
                    alt=""
                  />
                </div>
              </div>
              {/* my Portfolio  */}
              <div className="flex flex-col md:flex-row gap-5 max-h-[200px] mt-60 md:mt-5">
                {/* contents  */}
                <div className="flex-2 hover:shadow-2xl duration-700 border-2 border-cyan-100/75 p-4 rounded-2xl">
                  <p
                    className="inline-block bg-cyan-300 border-cyan-500  w-4 h-4 shadow-2xl  rounded-full
                                md:-ml-13 -ml-6 absolute blur-xs  -mt-5"
                  ></p>

                  <div className="flex justify-between">
                    <h1 className="text-lg md:text-2xl lg:text-3xl font-bold font-sans p-2">
                      My Portfolio
                    </h1>
                    <p>Jan 2026 - Oct 2026</p>
                  </div>
                  <li className=" opacity-95 list-disc list-inside">
                    Front-end development using HTML5, Tailwind CSS, React.js
                  </li>
                  <li className=" opacity-95 list-disc list-inside">
                    Backend Development with Spring-boot, APIs,
                    PostgreSQL(Teamate)
                  </li>
                  <li className=" opacity-95 list-disc list-inside">
                    UI/UX Design & Prototyping in Figma
                  </li>
                  <li className=" opacity-95 list-disc list-inside">
                    Git & GitHub for Collaboration
                  </li>
                </div>
                {/* images  */}
                <div className="flex-1 max-h-[200px]">
                  <img
                    src="images/allTefl.jpg"
                    className="h-[200px] w-[340px] rounded-xl mb-5"
                    alt=""
                  />
                </div>
              </div>
              {/* Pharmacy Managment system  */}
              <div className="flex flex-col md:flex-row gap-5 max-h-[200px] mt-64 md:mt-5">
                {/* contents  */}
                <div className="flex-2 hover:shadow-2xl duration-700 border-2 border-cyan-100/75 p-4 rounded-2xl">
                  <p
                    className="inline-block bg-cyan-300 border-cyan-500  w-4 h-4 shadow-2xl  rounded-full
                                md:-ml-13 -ml-6 absolute blur-xs  -mt-5"
                  ></p>

                  <div className="flex justify-between">
                    <h1 className="text-lg md:text-2xl py-2 lg:text-3xl font-bold font-sans p5">
                      Pharmacy Management System
                    </h1>
                    <p>Nov 2025 - Feb 2026</p>
                  </div>
                  <li className=" opacity-95 list-disc list-inside">
                    Front-end development using HTML5,CSS3, Bootstrap(Framework)
                  </li>
                  {/* <li className=" opacity-95 list-disc list-inside">
                                    Backend Development with Spring-boot, APIs, PostgreSQL(Teamate)
                                </li>
                                <li className=" opacity-95 list-disc list-inside">
                                    UI/UX Design & Prototyping in Figma
                                </li>
                                <li className=" opacity-95 list-disc list-inside">
                                    Git & GitHub for Collaboration
                                </li> */}
                </div>
                {/* images  */}
                <div className="flex-1 max-h-[200px]">
                  <img
                    src="images/webCourse.jpg"
                    className="h-[200px] w-[340px] rounded-xl"
                    alt=""
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Gallary section of my portfolio */}
        <section className="px-8 md:px-32 mt-60 md:mt-24 lg:mt-30">
          <h1 className="text-center text-2xl md:text-3xl lg:text-4xl font-bold font-sans ">
            Gallary
          </h1>
          <p className="text-lg font-sans font-semibold opacity-50 text-center">
            A visual journey through my practical experiences and professional
            journey.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-5 mt-10">
            <img
              src="images/present.jpg"
              className="w-[350px] h-[200px] hover:outline-1 outline-cyan-400/45 outline-offset-4 duration-500 bg-cover rounded-xl hover:scale-105 hover:shadow-2xl"
              alt="img URL is incorrect!"
            />

            <img
              src="images/123.jpg"
              className="w-[350px] h-[200px] hover:outline-1 outline-cyan-400/45 outline-offset-4 duration-500 bg-contain rounded-xl hover:scale-105 hover:shadow-2xl"
              alt="img URL is incorrect!"
            />

            <img
              src="images/webCourse.jpg"
              className="w-[350px] hover:outline-1 outline-cyan-400/45 outline-offset-4 duration-500 h-[200px] bg-cover rounded-xl hover:scale-105 hover:shadow-2xl"
              alt="img URL is incorrect!"
            />

            <img
              src="images/allTefl.jpg"
              className="w-[350px] hover:outline-1 outline-cyan-400/45 outline-offset-4 duration-500 h-[200px] bg-cover rounded-xl hover:scale-105 hover:shadow-2xl"
              alt="img URL is incorrect!"
            />
          </div>
        </section>
        {/* Education section of my portfolio  */}
        <section className="px-8 md:px-32  mt-20 md:mt-24 lg:mt-30">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold font-sans text-center">
            Education
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2  gap-5 mt-10 mb-30">
            <div className=" bg-olive-50 shadow-lg border-olive-300/30 border-2 hover:shadow-xl/30 rounded-2xl p-6">
              <h1 className="text-lg md:text-xl font-bold font-sans ">
                Student in Computer Science (SCS)
              </h1>
              <p className="text-md font-bold opacity-70">Balkh University</p>
              <p className="text-md font-bold opacity-70">
                Balkh, Afghanistan, 2024 - present
              </p>
            </div>
            <div className=" bg-olive-50 shadow-lg border-olive-300/30 border-2 hover:shadow-xl/30   rounded-2xl p-4">
              <h1 className="text-lg md:text-xl font-bold font-sans ">
                6 Month Frontend Certification (MFC)
              </h1>
              <p className="text-md font-bold opacity-70">
                د ځوانانو چارو آمریت
              </p>
              <p className="text-md font-bold opacity-70">
                Balkh Province, Afghanistan, Apr 2025 - Sep 2025
              </p>
            </div>
            <div className=" bg-olive-50 shadow-lg border-olive-300/30 border-2 hover:shadow-xl/30 rounded-2xl p-4">
              <h1 className="text-lg md:text-xl font-bold font-sans ">
                Diploma in English Language (DEL)
              </h1>
              <p className="text-md font-bold opacity-70">
                TOEFL Galaxy International
              </p>
              <p className="text-md font-bold opacity-70">
                Balkh Province, Afghanistan, 2025 - 2026
              </p>
            </div>
            <div className=" bg-olive-50 shadow-lg border-olive-300/30 border-2 hover:shadow-xl/30  rounded-2xl p-4">
              <h1 className="text-lg md:text-xl font-bold font-sans ">
                6 Month Computer Certification (MCC)
              </h1>
              <p className="text-md font-bold opacity-70">
                Universal Computer Academy
              </p>
              <p className="text-md font-bold opacity-70">
                Balkh Province, Afghanistan, March 2024 - Sep 2025
              </p>
            </div>
          </div>
        </section>
        {/* what Clients says  */}
        <section className="px-8 md:px-25 mt-20 md:mt-24 lg:mt-30">
          <Outlet/>
          <ReviewSection/>
        </section>
        {/* End image section  */}
        <section className="px-8 bg-cyan-50 md:px-32 mt-60 md:mt-24 lg:mt-30  mask-t-from-95%">
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 py-6
                "
          >
            <div className="place-items-center">
              <img
                src="images/meDesktop.png"
                className=" -scale-x-90  h-[300px] mask-r-from-70%"
                alt="image URL is incorrect"
              />
            </div>
            <div className="place-content-center place-items-center">
              <div className="text-xs md:text-lg mt-8 leading-20 -z-50">
                <div>
                  <p
                    color="#0F172A"
                    className=" text-center text-xl md:text-2xl lg:text-3xl font-bold font-sans"
                  >
                    Let's Connect
                  </p>
                  <p
                    className="text-wrap md:text-nowrap text-lg mt-10"
                    color="#0F172A"
                  >
                    Have you a project in mind? I'd love to hear about it.
                  </p>
                </div>
                <div className="flex flex-col md:flex-row py-3 gap-4 mt-3">
                  <Link
                    to="/Pages/RightReviewModal"
                    className="cursor-pointer bg-cyan-700 flex gap-2 place-content-center place-items-center
                             py-2 rounded-xl text-white font-bold w-48 h-10 hover:scale-105 duration-500 group"
                  >
                    <FaRegComment size={16}
                      className=" duration-200 "/>
                    Contact
                    <ArrowRight size={20}/>
                  </Link>
                  <Link to='/ContactPage'  className="group h-10 w-50 hover:scale-105 duration-500 items-center bg-cyan-700 text-white outline outline-cyan-900 flex gap-2 duration-500 text-nowrap px-6 py-3 rounded-xl font-bold text-md ">
                Contact Me
                <Send size={17} />
              </Link>
                </div>
              </div>
            </div>
            <div>
              <img
                src="images/modern.png"
                className="mask-l-from-70% mask-r-from-70%"
                alt=""
              />
            </div>
          </div>
        </section>
        <Footer/>
      </section>
    </>
  );
}

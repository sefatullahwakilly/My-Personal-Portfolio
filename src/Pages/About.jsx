import { ArrowUpRight, LayoutDashboardIcon, Send, View } from "lucide-react";
import {
  FaCss3Alt,
  FaHtml5,
  FaJs,
  FaLinkedinIn,
  FaLocationArrow,
  FaPhone,
  FaReact,
  FaRegArrowAltCircleUp,
  FaRegCopyright,
  FaStar,
} from "react-icons/fa";
import {
  SiFacebook,
  SiFigma,
  SiGit,
  SiGithub,
  SiGmail,
  SiNpm,
  SiTailwindcss,
  SiTiktok,
  SiVite,
  SiYoutube,
} from "react-icons/si";
import { Link } from "react-router-dom";
import ResponsiveNavbar from "../Component/ResponsiveNavbar";
import ContactPage from "./ContactPage";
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
                  {/* Asalamualikum (Hi) 👋 there, I am an intermediate level Frontend Web Developer and Software Engineering student at Balkh University,
                    Afghanistan. I enjoy building modern, responsive, and user-friendly web interfaces using
                    HTML, CSS, JavaScript, React.js, and Tailwind CSS. I am continuously improving my skills,
                    working on practical projects, and exploring new technologies to grow as a professional
                    web developer. */}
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

              <div className="flex relative place-content-center place-items-center">
                <img
                  src="images/removedbg.png"
                  className="w-[520px] z-10 max-h-[450px] rounded-2xl mask-r-from-90% mask-t-from-95% mask-l-from-80%"
                  alt="Sefatullah Wakilly"
                />
                <img
                  src="images/removedbgwith.png"
                  className="absolute z-0 h-[300px]"
                  alt=""
                />
              </div>
            </div>
          </section>
        </>
        {/* <section className="bg-cyan-50 shadow-xl">
                <ResponsiveNavbar/>
                <div className="py-5 min-h-[360px] max-h-auto border-cyan-100 border-b-2 w-full grid md:grid-cols-2 gap-10 px-8 md:px-32">
                    <div>
                        <button className=" px-5 py-3 rounded-2xl font-bold border-cyan-300 border bg-cyan-200/50 my-4 shadow-2xl">About</button>
                        <h1 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold mb-3 my-6 pl-5">Sefatullah Wakilly</h1>
                        <p className="font-serif text-justify pl-2 sm:pl-4 pb-3 text-sm sm:text-base lg:text-lg">
                            Asalamualikum (Hi) 👋 there, I am an intermediate level Frontend Web Developer and Software Engineering student at Balkh University,
                            Afghanistan. I enjoy building modern, responsive, and user-friendly web interfaces using
                            HTML, CSS, JavaScript, React.js, and Tailwind CSS. I am continuously improving my skills,
                            working on practical projects, and exploring new technologies to grow as a professional
                            web developer.
                        </p>
                    </div>
                    <div className="place-content-center place-items-center">
                        <img src="images/Modern Teal Developer Portfolio Portrait.png"
                        className="w-[520px] max-h-[450px] rounded-2xl mask-r-from-90% mask-t-from-95% mask-l-from-80%"
                        alt="" />
                    </div>
                </div>
            </section> */}
        {/* just about  */}
        <div className="py-5 group mt-64 md:mt-24 place-items-center place-content-center min-h-[360px] max-h-[500px] lg:mt-14 w-full grid md:grid-cols-2 gap-y-10 px-8 md:px-32">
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
              <Link
                to="/"
                className="cursor-pointer bg-cyan-700 flex gap-2 items-center hover:bg-cyan-600
                                px-3 py-2 rounded-xl text-white font-bold w-48 h-10 text-center"
              >
                <View size={15} />
                View Portfolio
              </Link>
              <Link className="border cursor-pointer px-8 py-2 items-center font-semibold flex gap-2 rounded-xl hover:bg-cyan-700 duration-500 hover:text-white">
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
        <section className="px-8 md:px-32 mt-20 md:mt-24 lg:mt-30">
          <button
            className="bg-cyan-100 border-2 border-cyan-300/70 px-5 py-2 text-xs
                    md:text-sm opacity-80 rounded-full font-bold text-center"
          >
            Exhibition Review
          </button>
          <h1 className="my-4 text-lg md:text-2xl lg:text-3xl xl:text-4xl font-semibold ">
            What Clients say
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 ">
            <div className="flex gap-2">
              <h1 className="text-2xl font-bold">4.0</h1>
              <div>
                <p>⭐⭐⭐⭐</p>
                <p className="opacity-70">Based on 4 reviews</p>
              </div>
            </div>
            <div className="flex gap-5 place-content-end">
              <button className="px-8 items-center py-2 cursor-pointer rounded-full  border border-cyan-300 flex gap-2">
                See all reviews
                <FaRegArrowAltCircleUp size={20} />
              </button>
              <button
                className="px-8 items-center py-2 cursor-pointer rounded-full  border border-cyan-500 flex gap-2
                        font-bold bg-cyan-300/50"
              >
                Write a review
              </button>
            </div>
          </div>
          {/* reviews  */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-transparent shadow-2xl border border-cyan-300/30 hover:scale-105 duration-500 rounded-xl p-5">
              <div className="flex gap-5 ">
                <img
                  src="images/present.jpg"
                  className="w-12 h-12 rounded-full"
                  alt=""
                />
                <div>
                  <h1 className="font-bold">Ahmad Ahmadi</h1>
                  <div className="flex gap-2 items-center">
                    <p className="text-xs flex flex-2">
                      <FaStar className="text-amber-400" />
                      <FaStar className="text-amber-400" />
                      <FaStar className="text-amber-400" />
                      <FaStar className="text-amber-400" />
                    </p>
                    <p>2 month ago</p>
                  </div>
                </div>
              </div>
              <div className="flex"></div>
              <p>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                Veritatis inventore, vel esse dolorum officia provident quia est
                cumque, assumenda veniam sequi. Sequi maxime distinctio
                consectetur assumenda tempora dignissimos iure autem!
              </p>
            </div>
            <div className="bg-transparent shadow-2xl border border-cyan-300/30 hover:scale-105 duration-500 rounded-xl p-5">
              <div className="flex gap-5 ">
                <img
                  src="images/mobileAppDesign.png"
                  className="w-12 h-12 rounded-full"
                  alt=""
                />
                <div>
                  <h1 className="font-bold">Samadullah</h1>
                  <div className="flex gap-2 items-center">
                    <p className="text-xs flex flex-2">
                      <FaStar className="text-amber-400" />
                      <FaStar className="text-amber-400" />
                      <FaStar className="text-amber-400" />
                      <FaStar className="text-amber-400" />
                    </p>
                    <p>2 days ago</p>
                  </div>
                </div>
              </div>
              <div className="flex"></div>
              <p>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                Veritatis inventore, vel esse dolorum officia provident quia est
                cumque, assumenda veniam sequi. Sequi maxime distinctio
                consectetur assumenda tempora dignissimos iure autem!
              </p>
            </div>
            <div className="bg-transparent shadow-2xl border border-cyan-300/30 hover:scale-105 duration-500 rounded-xl p-5">
              <div className="flex gap-5 ">
                <img
                  src="images/allTefl.jpg"
                  className="w-12 h-12 rounded-full"
                  alt=""
                />
                <div>
                  <h1 className="font-bold">Akram Sarwari</h1>
                  <div className="flex gap-2 items-center">
                    <p className="text-xs flex flex-2">
                      <FaStar className="text-amber-400" />
                      <FaStar className="text-amber-400" />
                      <FaStar className="text-amber-400" />
                      <FaStar className="text-amber-400" />
                    </p>
                    <p>4 month ago</p>
                  </div>
                </div>
              </div>
              <div className="flex"></div>
              <p>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                Veritatis inventore, vel esse dolorum officia provident quia est
                cumque, assumenda veniam sequi. Sequi maxime distinctio
                consectetur assumenda tempora dignissimos iure autem!
              </p>
            </div>
            <div className="bg-transparent shadow-2xl border border-cyan-300/30 hover:scale-105 duration-500 rounded-xl p-5">
              <div className="flex gap-5 ">
                <img
                  src="images/123.jpg"
                  className="w-12 h-12 rounded-full"
                  alt=""
                />
                <div>
                  <h1 className="font-bold">Najib Balkhi</h1>
                  <div className="flex gap-2 items-center">
                    <p className="text-xs flex flex-2">
                      <FaStar className="text-amber-400" />
                      <FaStar className="text-amber-400" />
                      <FaStar className="text-amber-400" />
                      <FaStar className="text-amber-400" />
                    </p>
                    <p>8 month ago</p>
                  </div>
                </div>
              </div>
              <div className="flex"></div>
              <p>
                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                Veritatis inventore, vel esse dolorum officia provident quia est
                cumque, assumenda veniam sequi. Sequi maxime distinctio
                consectetur assumenda tempora dignissimos iure autem!
              </p>
            </div>
          </div>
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
                <div className="flex flex-col items-center md:flex-row py-3 gap-4 mt-3">
                  <Link
                    to="*"
                    className="cursor-pointer bg-cyan-700 flex gap-2 place-content-center place-items-center
                                px-3 py-2 rounded-xl text-white font-bold w-48 h-10 hover:scale-105 duration-500 group"
                  >
                    Contact
                    <ArrowUpRight
                      size={20}
                      className="group-hover:scale-150 duration-500 "
                    />
                  </Link>
                  <Link to='/Pages/ContactPage'  className="group h-10 w-50 hover:scale-105 duration-500 items-center bg-cyan-700 text-white outline outline-cyan-900 flex gap-2 duration-500 text-nowrap px-6 py-3 rounded-xl font-bold text-md ">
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

        {/* Footer */}
        <footer className="relative  isolate overflow-hidden bg-[#080F1E] text-slate-200 px-8 md:px-16 lg:px-32 pt-18 pb-6">
          {/* Background glow effects */}
          <div className="absolute -top-32 -right-20 -z-10 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />
          <div className="absolute bottom-0 -left-20 -z-10 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />

          {/* Top accent line */}
          <div className="absolute top-0 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4  gap-10 lg:gap-8">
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
                  <Link
                    to="/"
                    className="group flex items-center gap-2 hover:text-cyan-400 hover:translate-x-1 transition-all duration-300"
                  >
                    Home
                    <ArrowUpRight
                      size={16}
                      className="text-cyan-400 opacity-0 group-hover:opacity-100 transition-all"
                    />
                  </Link>
                </li>
                <li>
                  <Link
                    to="/Services"
                    className="group flex items-center gap-2 hover:text-cyan-400 hover:translate-x-1 transition-all duration-300"
                  >
                    Services
                    <ArrowUpRight
                      size={16}
                      className="text-cyan-400 opacity-0 group-hover:opacity-100 transition-all"
                    />
                  </Link>
                </li>
                <li>
                  <Link
                    to="/About"
                    className="group flex items-center gap-2 hover:text-cyan-400 hover:translate-x-1 transition-all duration-300"
                  >
                    About
                    <ArrowUpRight
                      size={16}
                      className="text-cyan-400 opacity-0 group-hover:opacity-100 transition-all"
                    />
                  </Link>
                </li>
                <li>
                  <Link
                    to="/Portfolio"
                    className="group flex items-center gap-2 hover:text-cyan-400 hover:translate-x-1 transition-all duration-300"
                  >
                    Portfolio
                    <ArrowUpRight
                      size={16}
                      className="text-cyan-400 opacity-0 group-hover:opacity-100 transition-all"
                    />
                  </Link>
                </li>
                <li>
                  <Link
                    to="/Products"
                    className="group flex items-center gap-2 hover:text-cyan-400 hover:translate-x-1 transition-all duration-300"
                  >
                    Products
                    <ArrowUpRight
                      size={16}
                      className="text-cyan-400 opacity-0 group-hover:opacity-100 transition-all"
                    />
                  </Link>
                </li>
                <li>
                  <Link
                    to="/Blog"
                    className="group flex items-center gap-2 hover:text-cyan-400 hover:translate-x-1 transition-all duration-300"
                  >
                    Blog
                    <ArrowUpRight
                      size={16}
                      className="text-cyan-400 opacity-0 group-hover:opacity-100 transition-all"
                    />
                  </Link>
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
                  <FaLocationArrow
                    size={20}
                    className="text-cyan-400 shrink-0"
                  />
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
  );
}

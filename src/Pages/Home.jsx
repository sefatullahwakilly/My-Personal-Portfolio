import { ArrowUpRight, Layers, Send } from "lucide-react";
import {
  FaArrowRight,
  FaCss3Alt,
  FaHtml5,
  FaJs,
  FaReact,
} from "react-icons/fa";
import {
  SiFigma,
  SiGit,
  SiGithub,
  SiNpm,
  SiTailwindcss,
  SiVite,
  SiWhatsapp,
} from "react-icons/si";
import { Link, Outlet } from "react-router-dom";
import AnimatedRole from "../Component/AnimatedRole.jsx";
import Boxes from "../Component/Boxes.jsx";
import HeroImageSlider from "../Component/HeroImageSlider.jsx";
import LanguagesBoxes from "../Component/LanguagesBoxes.jsx";
import ResponsiveNavbar from "../Component/ResponsiveNavbar.jsx";
import ReviewSection from "../Component/ReviewSection.jsx";
import Footer from "./Footer.jsx";
export default function Home() {
  // popup for services
  const showPopup = ()=>{
    alert(`There is no others yet, please wait we will add them`)
  }
  // popup for projects
  const projectsShowPopup = ()=>{
    confirm('We will share with you when we create.')
  }
  return (
    <section className="w-full">
      <ResponsiveNavbar />
      <section className="grid grid-cols-1 md:grid-cols-2 p-3 sm:p-5 md:p-4 lg:p-5 mx-3 xl:mx-20">
        {/* Hero - text */}
        <div className="min-w-0 p-2 md:p-5">
          <p className="shadow-2xl bg-olive-50 outline outline-slate-200 hidden md:text-sm lg:text-lg px-2 md:px-4 py-1 rounded-full md:inline-block">
            السلام عليكم / سلام 👋 (Asalamualikum / Salam) there, I am
          </p>
          <h1
            className="text-2xl md:text-3xl lg:text-5xl xl:text-6xl font-bold p-2"
            color="#0F172A"
          >
            Sefatullah Wakilly
          </h1>
          {/* Animated Role */}
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold">
            <AnimatedRole />
          </h2>
          <h5 className="bg-olive-100 my-2 text-center mb-4 md:mb-0 md:my-6 inline-block ml-0 md:ml-5 py-1 px-2 md:px-6 rounded-full  text-sm">
            Website Developer for Afghan businesses | Web Designer Balkh
          </h5>
          <p className="font-serif pl-2 sm:pl-4 pb-3 text-sm sm:text-base lg:text-lg">
            I'm a Frontend Web Developer and Software Engineering student at
            Balkh University, Afghanistan. I enjoy building modern, responsive,
            and user-friendly web interfaces using HTML, CSS, JavaScript,
            React.js, and Tailwind CSS. I am continuously improving my skills,
            working on practical projects, and exploring new technologies to
            grow as a professional web developer.
          </p>
          {/* Statistics */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-5 items-center">
            <Boxes name={`2+`} text={"Projects"} />
            <Boxes name={`0`} text={`Clients`} />
            <Boxes name={"8+"} text={"Months"} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="flex flex-col xl:flex-row gap-3 sm:gap-5 mt-5">

              <Link to='/ContactPage'  className="group items-center bg-cyan-800 text-white outline outline-cyan-900 flex gap-2 duration-500 text-nowrap px-6 py-3 rounded-xl font-bold text-md ">
                Contact Me
                <Send size={17} />
              </Link>
              <Link
                to="/Portfolio"
                className="group items-center outline outline-cyan-900 flex gap-2 duration-500 text-nowrap px-5 py-3 rounded-xl font-bold text-md "
              >
                View My Work
                <ArrowUpRight
                  className="group-hover:-translate-y-2 group-hover:translate-x-2 duration-300"
                  size={20}
                />
              </Link>

              <Link
                to="/Pages/Services"
                className="bg-cyan-800 text-nowrap flex gap-2 px-10 py-3 rounded-xl hover:bg-cyan-950 font-bold text-md text-white"
              >
                <Layers size={20} />
                Services
              </Link>
            </div>
          </div>
        </div>
        {/* Hero - image */}
        <div className="relative min-w-0 w-full">
          <div className="flex place-content-center w-full my-6 lg:my-0 xl:max-w-[550px] mx-auto min-w-[300px]">
            <HeroImageSlider/>
          </div>
          {/* <div className="relative -top-10/12 left-5/12 animate-pulse place-items-center place-content-center w-40 h-40 rounded-full outline-blue-200/50 outline-2">
            <div className="absolute top-9 animate-spin place-items-center place-content-center w-30 h-30 rounded-full outline-blue-200/50 outline-2">
              <div className="absolute top-9 place-items-center place-content-center w-20 h-20 rounded-full outline-blue-200 outline-2"></div>
            </div>
          </div> */}
        </div>
      </section>
      {/* balkh University  */}
      <section className="relative">
        <div
          className="my-4 h-auto mx-5 md:mx-30 p-4 md:p-8 bg-cyan-900
                text-white rounded-3xl hover:scale-105 duration-500 shadow-2xl"
        >
          <p
            className="text-xl md:text-3xl lg:text-4xl text-center font-bold font-serif
                    "
          >
            Balkh University
          </p>
          <h2
            className="text-lg md:text-2xl lg:text-3xl text-center font-serif
                    "
          >
            {" "}
            Computer Science - Software Engineering Student
          </h2>
        </div>
      </section>
      {/* languages and tools  */}
      <section className="">
        <div className="items-center content-center mx-7 md:mx-30 mt-20">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-center">
            Languages And Tools I Use
          </h1>
          <div className="mt-5">
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-5">
              <LanguagesBoxes name="HTML5" icon={FaHtml5} color="#E34F26" />

              <LanguagesBoxes name="CSS3" icon={FaCss3Alt} color="#1572B6" />

              <LanguagesBoxes name="JavaScript" icon={FaJs} color="#F7DF1E" />

              <LanguagesBoxes name="React.js" icon={FaReact} color="#61DAFB" />

              <LanguagesBoxes
                name="Tailwind CSS"
                icon={SiTailwindcss}
                color="#06B6D4"
              />

              <LanguagesBoxes name="Git" icon={SiGit} color="#F05032" />

              <LanguagesBoxes name="GitHub" icon={SiGithub} color="#181717" />

              <LanguagesBoxes name="Vite" icon={SiVite} color="#646CFF" />

              <LanguagesBoxes name="NPM" icon={SiNpm} color="#646CFF" />

              <LanguagesBoxes name="Figma" icon={SiFigma} color="#646CFF" />
            </div>
          </div>
        </div>
      </section>
      {/* services section  */}
      <section
        className="grid grid-cols-1 gap-5 p-3 sm:p-5 md:p-8 lg:p-10 mx-3 mt-10 md:mt-14 md:mx-30
            place-content-center place-items-center"
      >
        {/* info  */}
        <div className="flex flex-col items-center">
          <h1 className="text-lg md:text-xl lg:text-2xl xl:text-4xl font-sans font-semibold text-center ">
            Website Designer for Afghan Businesses | Web Developer Balkh
          </h1>
          <p className="px-6 md:px-30 lg:px-50 xl:px-70 text-wrap mt-3 md:mt-6 text-xs md:text-md lg:text-lg font-sans text-center">
            As a professional website designer and web developer in Afghanistan,
            I provide complete web solutions for Afghan businesses in Balkh and
            across Afghanistan. From website design and domain registration to
            hosting setup, social media services - I provide all the services
            Afghan businesses need to succeed online.
          </p>
        </div>
        {/* cards  */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-5">
          <div className="shadow-xl overflow-hidden group rounded-xl hover:scale-105 duration-500 hover:shadow-2xl hover:border-t-4 border-t">
            <div className="w-full ">
              <img
                src="images/webDesign.png"
                className=" rounded-t-xl group-hover:scale-105 duration-500"
                alt="images/webDesign.png"
              />
            </div>
            <div className="p-4">
              <h1 className="text-lg md:text-xl font-semibold font-sans py-2">
                Website Design
              </h1>
              <p>
                Create modern, visually appealing, and user-friendly website
                designs with clean layouts, attractive colors, and intuitive
                navigation.
              </p>
            </div>
          </div>
          <div className="overflow-hidden group shadow-xl rounded-xl hover:scale-105 duration-500 hover:shadow-2xl hover:border-t-4 border-t">

              <div className="w-full ">
                <img
                  src="images/WebAppsDevelopment.png"
                  className=" rounded-t-xl group-hover:scale-105 duration-500"
                  alt="images/webDesign.png"
                />
              </div>
            <div className="p-4">
              <h1 className="text-lg md:text-xl font-semibold font-sans py-2">
                Desktop Application Development
              </h1>
              <p>
                Develop functional and interactive web applications with modern
                frontend technologies, reusable components, and user-friendly
                interfaces.
              </p>
            </div>
          </div>
          <div className="overflow-hidden group shadow-xl rounded-xl hover:scale-105  duration-500 hover:shadow-2xl hover:border-t-4 border-t">

            <div className="w-full ">
                <img
                  src="images/mobileAppDesign.png"
                  className=" rounded-t-xl group-hover:scale-105 duration-500"
                  alt="images/webDesign.png"
                />
              </div>
            <div className="p-4">
              <h1 className="text-lg md:text-xl font-semibold font-sans py-2">
                Mobile Application Development
              </h1>
              <p>
                Develop user-friendly and responsive mobile applications with
                modern technologies, intuitive interfaces, and smooth navigation
                to deliver an excellent mobile experience.
              </p>
            </div>
          </div>
          <div className="overflow-hidden group shadow-xl rounded-xl hover:scale-105 duration-500 hover:shadow-2xl hover:border-t-4 border-t">

            <div className="w-full ">
                <img
                  src="images/webDesign.png"
                  className=" rounded-t-xl group-hover:scale-105 duration-500"
                  alt="images/webDesign.png"
                />
              </div>
            <div className="p-4">
              <h1 className="text-lg md:text-xl font-semibold font-sans py-2">
                Computational Services
              </h1>
              <p>
                Deliver efficient technology solutions through software
                development, data processing, and computer-based tools designed
                to simplify tasks and improve productivity.
              </p>
            </div>
          </div>
        </div>
        <button onClick={showPopup}
          className="bg-cyan-100 border border-cyan-500 px-8 py-2 mt-10 w-60 h-10 rounded-full font-semibold font-sans group
                    flex gap-4 place-content-center place-items-center hover:bg-cyan-200"
        >
          View All Serivces
          <FaArrowRight
            size={14}
            className="group-hover:translate-x-2 duration-300"
          />
        </button>
      </section>

      {/* Featured Projects section  */}
      <section
        className="grid grid-cols-1 gap-5 p-3 sm:p-5 md:p-8 lg:p-10 mx-3 mt-10 md:mt-14 md:mx-30
            place-content-center place-items-center"
      >
        {/* info  */}
        <div className="flex flex-col items-center">
          <h1 className="text-lg md:text-xl lg:text-2xl xl:text-4xl font-sans font-bold text-center ">
            Featured Projects
          </h1>
          <p className="px-6 md:px-30 lg:px-50 xl:px-70 text-wrap  md:mt-6 text-xs md:text-md lg:text-lg font-sans text-center">
            A selection of recent work across products and brands.
          </p>
        </div>
        {/* cards  */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ">
          <div className="overflow-hidden group shadow-xl rounded-xl hover:scale-105 duration-500 hover:shadow-2xl hover:border-t-4 border-t">

            <div className="w-full ">
                <img
                  src="images/EasyCount.png"
                  className=" rounded-t-xl group-hover:scale-105 duration-500"
                  alt="images/webDesign.png"
                />
              </div>
            <div className="p-4">
              <h1 className="text-lg md:text-xl font-semibold font-sans py-2">
                EasyCount
              </h1>
              <p>
                A smart accounting and financial management system designed to
                simplify daily business operations, track income and expenses,
                manage transactions, and monitor financial performance through
                an intuitive dashboard.
              </p>
              <div className="flex gap-4 mt-5">
                <p className="px-2 md:px-3 text-xs md:text-md py-1 rounded-xl shadow-xl font-sans font-semibold bg-olive-50 border border-olive-200/80">
                  HTML5
                </p>
                <p className="px-2 md:px-3 text-xs md:text-md py-1 rounded-xl shadow-xl font-sans font-semibold bg-olive-50 border border-olive-200/80">
                  CSS3
                </p>
                <p className="px-2 md:px-3 text-xs md:text-md py-1 rounded-xl shadow-xl font-sans font-semibold bg-olive-50 border border-olive-200/80">
                  JavaScript
                </p>
              </div>

              <a
                href="http://localhost:5175"
                className="flex mt-5  text-cyan-500 duration-500 hover:underline  gap-3 items-center cursor-pointer group"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Project
                <ArrowUpRight
                  size={14}
                  className="group-hover:-translate-y-1 duration-300"
                />
              </a>
            </div>
          </div>
          <div className="overflow-hidden group shadow-xl rounded-xl hover:scale-105 duration-500 hover:shadow-2xl hover:border-t-4 border-t">
            <div className="w-full ">
                <img
                  src="images/pharmacyManagement.png"
                  className=" rounded-t-xl group-hover:scale-105 duration-500"
                  alt="images/webDesign.png"
                />
              </div>
            <div className="p-4">
              <h1 className="text-lg md:text-xl font-semibold font-sans py-2">
                Pharmacy Management System
              </h1>
              <p>
                A comprehensive pharmacy management solution designed to
                streamline medicine inventory, sales, purchases, and business
                operations while helping pharmacies manage their daily
                activities efficiently.
              </p>
              <div className="flex gap-4 mt-5">
                <p className="px-2 md:px-3 text-xs md:text-md py-1 rounded-xl shadow-xl font-sans font-semibold bg-olive-50 border border-olive-200/80">
                  HTML5
                </p>
                <p className="px-2 md:px-3 text-xs md:text-md py-1 rounded-xl shadow-xl font-sans font-semibold bg-olive-50 border border-olive-200/80">
                  CSS3
                </p>
                <p className="px-2 md:px-3 text-xs md:text-md py-1 rounded-xl shadow-xl font-sans font-semibold bg-olive-50 border border-olive-200/80">
                  JavaScript
                </p>
              </div>
              <a
                href="file:///C:/Users/Administrator/Desktop/MainPharmacyManaementSystem/PharmacyManagementSystemSite/second.html"
                rel="noopener noreferrer"
                target="_blank"
                className="flex mt-5 text-cyan-500 duration-500 hover:underline  gap-3 items-center cursor-pointer group"
              >
                View Project
                <ArrowUpRight
                  size={14}
                  className="group-hover:-translate-y-1 duration-300"
                />
              </a>
            </div>
          </div>
          <div className="overflow-hidden group shadow-xl rounded-xl hover:scale-105 duration-500 hover:shadow-2xl hover:border-t-4 border-t">
            <div className="w-full ">
                <img
                  src="images/myPortfolio.png"
                  className=" rounded-t-xl group-hover:scale-105 duration-500"
                  alt="images/webDesign.png"
                />
              </div>
            <div className="p-4">
              <h1 className="text-lg md:text-xl font-semibold font-sans py-2">
                My Personal Portfolio
              </h1>
              <p>
                A modern and responsive personal portfolio showcasing my
                frontend development skills, projects, technical expertise, and
                professional journey through a clean and interactive user
                experience.
              </p>
              <div className="flex gap-4 mt-5">
                <p className="px-2 md:px-3 text-xs md:text-md py-1 rounded-xl shadow-xl font-sans font-semibold bg-olive-50 border border-olive-200/80">
                  HTML5
                </p>
                <p className="px-2 md:px-3 text-xs md:text-md py-1 rounded-xl shadow-xl font-sans font-semibold bg-olive-50 border border-olive-200/80">
                  CSS3
                </p>
                <p className="px-2 md:px-3 text-xs md:text-md py-1 rounded-xl shadow-xl font-sans font-semibold bg-olive-50 border border-olive-200/80">
                  JavaScript
                </p>
              </div>
              <li className="flex mt-5 text-cyan-500 duration-500 hover:underline  gap-3 items-center cursor-pointer group">
                View Project
                <ArrowUpRight
                  size={14}
                  className="group-hover:-translate-y-1 duration-300"
                />
              </li>
            </div>
          </div>
          <div className="overflow-hidden group shadow-xl rounded-xl hover:scale-105 duration-500 hover:shadow-2xl hover:border-t-4 border-t">
            <div className="w-full ">
                <img
                  src="images/FigmaDesign.png"
                  className=" rounded-t-xl group-hover:scale-105 duration-500"
                  alt="images/webDesign.png"
                />
            <div className="p-4">
              <h1 className="text-lg md:text-xl font-semibold font-sans py-2">
                Design With Figma
              </h1>
              <p>
                Create visually appealing designs with modern layouts,
                harmonious colors, and creative elements. Focus on delivering
                attractive, user-friendly experiences that communicate ideas
                effectively.
              </p>
              <div className="flex gap-4 mt-5">
                <p className="px-2 md:px-3 text-xs md:text-md py-1 rounded-xl shadow-xl font-sans font-semibold bg-olive-50 border border-olive-200/80">
                  Figma
                </p>
                <p className="px-2 md:px-3 text-xs md:text-md py-1 rounded-xl shadow-xl font-sans font-semibold bg-olive-50 border border-olive-200/80">
                  AI
                </p>
                <p className="px-2 md:px-3 text-xs md:text-md py-1 rounded-xl shadow-xl font-sans font-semibold bg-olive-50 border border-olive-200/80">
                  Claude AI
                </p>
              </div>
              <li className="flex mt-5 text-cyan-500 duration-500 hover:underline  gap-3 items-center cursor-pointer group">
                View Project
                <ArrowUpRight
                  size={14}
                  className="group-hover:-translate-y-1 duration-300"
                />
              </li>
            </div>
          </div>
        </div>
        <button onClick={projectsShowPopup}
          className="bg-cyan-100 border border-cyan-500 px-8 mt-10 py-2 w-60 h-10 rounded-full font-semibold font-sans group
                    flex gap-4 place-content-center place-items-center hover:bg-cyan-200"
        >
          View All Serivces
          <FaArrowRight
            size={14}
            className="group-hover:translate-x-2 duration-300"
          />
        </button>
        </div>
      </section>
      {/* what Clients says  */}
      <section className="px-3 md:px-25 mt-20 md:mt-24 lg:mt-30">
        {/* <button
          className="bg-cyan-100 border-2 border-cyan-300/70 px-5 py-2 text-xs
                    md:text-sm opacity-80 rounded-full font-bold text-center"
        >
          Exhibition Review
        </button> */}
        <Outlet />
        <ReviewSection />
      </section>
      {/* get in touch */}
      <section className="px-3 md:px-30 my-24">
        <div className="grid grid-cols-1 md:grid-cols-2 rounded-xl">
          {/* content tex  */}
          <div className="flex flex-col place-content-center place-items-center md:rounded-l-2xl bg-cyan-600">
            <h1
              className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-sans
                        font-bold text-center my-5 "
            >
              Let's Get In Touch
            </h1>
            <p className="text-md lg:text-lg my-5 font-semibold font-fans px-10 text-wrap text-center">
              Have a project in mind or a question? Reach out — I usually
              respond within 12 hours.
            </p>
            <div className="flex py-8 md:py-0 gap-3">
              <Link to='/ContactPage'  className="group items-center bg-cyan-800 text-white outline outline-cyan-900 flex gap-2 duration-500 text-nowrap px-6 py-3 rounded-xl font-bold text-md ">
                Contact Me
                <Send size={17} />
              </Link>
              <button
                className="bg-cyan-700 text-white font-sans flex gap-4 items-center
                            text-xs md:text-lg text-center px-3 md:px-8 py-1 md:py-2 rounded-full hover:bg-olive-800 "
              >
                <SiWhatsapp size={20} className="text-cyan-400" />
                WhatsApp
              </button>
            </div>
          </div>
          {/* image  */}
          <div>
            <img src="images/meDesktop.png" alt="" />
          </div>
        </div>
      </section>
      <Footer/>
    </section>
  );
}

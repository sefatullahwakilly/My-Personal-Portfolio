import {
  ArrowUpRight,
  Code2,
  Code2Icon,
  Database,
  GemIcon,
  MonitorSmartphone,
  Palette,
  Search,
  Send,
  ShieldCheck,
  SmartphoneIcon,
  TrendingUp,
  Zap,
  ZapIcon,
} from "lucide-react";
import {
  FaCss3Alt,
  FaHtml5,
  FaJs,
  FaLinkedinIn,
  FaLocationArrow,
  FaPhone,
  FaReact,
  FaRegCopyright,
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
  SiWhatsapp,
  SiYoutube,
} from "react-icons/si";
import { Link } from "react-router-dom";
import DevelopmentProcess from "../Component/DevelopmentProcess";
import FeaturesBenefits from "../Component/FeaturesBenefits";
import ResponsiveNavbar from "../Component/ResponsiveNavbar";
import ContactPage from "./ContactPage";
export default function WebDev() {
  return (
    <>
      <section>
        {/* navabar  */}
        <ResponsiveNavbar />
        {/* hero section  */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full px-14 md:px-20 lg:px-30
        "
        >
          <div>
            <div>
              <p
                className="font-semibold text-md text-cyan-600 opacity-60
                    mt-7"
              >
                Home / Services /{" "}
                <span className="font-bold text-cyan-800">Web Development</span>
              </p>
              <div
                className="flex items-center w-[240px] gap-3 border border-cyan-200 shadow-2xl rounded-full px-1 place-content-center
                     py-1 font-bold text-sm my-5 bg-cyan-50 "
              >
                <Code2Icon size={15} />
                Web Development - Balkh
              </div>
            </div>
            <div>
              <h1 className="text-wrap text-lg md:text-xl lg:text-4xl xl:text-5xl font-bold font-sans my-7">
                Modern Web Development{" "}
                <span className="text-cyan-500">for Your Business</span>
              </h1>
              <p className="font-semibold font-sans text-md md:text-lg">
                I build responsive, modern, and user-friendly websites and web
                applications that bring your ideas to life. With a focus on
                clean design, smooth functionality, and great user experiences,
                I help businesses strengthen their online presence and grow in
                the digital world.
              </p>
              <div className="flex gap-5 my-8">
                <button className="flex gap-2 items-center bg-cyan-200 px-5 py-2 rounded-full text-black font-bold">
                  <SiGmail size={20} />
                  Get a quate
                </button>
                <button className="flex items-center gap-4 border border-cyan-300 px-5 py-2 rounded-full text-black font-bold">
                  <SiWhatsapp size={20} className="text-cyan-400" />
                  WhatsApp
                </button>
              </div>
              {/* boxes  */}
              <div className="flex gap-8">
                <div
                  className="bg-transparent shadow-2xl border border-cyan-700
                        p-5 w-72 h-20 md:w-[130px] md:h-[110px] hover:scale-110 duration-500 hover:bg-cyan-900 hover:text-white rounded-xl place-content-center place-items-center"
                >
                  <h1 className="text-xs md:text-lg font-bold font-sans text-center">
                    Web Apps
                  </h1>
                  <h2 className="text-xs md:text-lg lg:text-2xl font-bold">
                    1+
                  </h2>
                </div>
                <div
                  className="bg-transparent shadow-2xl border border-cyan-700
                        p-5  w-72 h-20 md:w-[130px] md:h-[110px] hover:scale-110 duration-500 hover:bg-cyan-900 hover:text-white rounded-xl place-content-center place-items-center"
                >
                  <h1
                    className="font-bold font-sans text-center text-xs md:text-lg
                            "
                  >
                    Web Sites
                  </h1>
                  <h2 className="text-2xl font-bold flex text-xs md:text-lg lg:text-2xl  items-center">
                    3 +
                  </h2>
                </div>
                <div
                  className="bg-transparent shadow-2xl border border-cyan-700
                        p-5 w-72 h-20 md:w-[130px] md:h-[110px] hover:scale-110 duration-500 hover:bg-cyan-900 hover:text-white rounded-xl place-content-center place-items-center"
                >
                  <h1
                    className="font-bold font-sans text-xl text-center flex items-center
                            text-xs md:text-lg"
                  >
                    8+ mth
                  </h1>
                  <h2 className="items-center text-sm ">Experience</h2>
                </div>
              </div>
            </div>
          </div>
          <div className=" items-center content-center">
            <img
              src="/images/firtsdesingning.png"
              className="rounded-xl hover:shadow"
              alt="asdfsd"
            />
          </div>
        </div>
      </section>
      {/* idea  */}
      <section className="mt-6 md:mt-27">
        <div
          className="bg-cyan-100 rounded-2xl border-cyan-800 border-2
             p-2 md:p-5 mx-14 md:mx-20 lg:mx-30 flex flex-col md:flex-row items-center justify-between"
        >
          <div className="flex flex-col md:flex-row gap-2">
            <h1
              className="text-start text-xs md:text-lg lg:text-xl font-light  md:font-semibold
                    font-sans "
            >
              Have any ideas? | I'd love to hear from you about it.{" "}
            </h1>
            <p className="items-bottom">
              Websites | Web Applications | Databases
            </p>
          </div>
          <button
            className="bg-cyan-200 h-12 hover:bg-cyan-300 group font-bold border-cyan-500 border-2 shadow-2xl px-6 rounded-2xl flex gap-2 items-center
                "
          >
            Share
            <ArrowUpRight
              size={20}
              className="group-hover:text-cyan-700 text-cyan-500 group-hover:-translate-y-1.5
                    duration-300 group-hover:translate-x-1.5"
            />
          </button>
        </div>
      </section>
      {/* What I offer — Types of web development services  */}
      <section className="mt-30">
        <h1
          className="font-bold font-sans text-lg md:text-xl lg:text-3xl xl:text-4xl
                    text-center my-8"
        >
          What I offer — Types of web development services
        </h1>
        <div className="mx-14 md:mx-20 lg:mx-30 mb-8">
          <p
            className="items-bottom bg-cyan-50 px-6 my-3  shadow-2xl shadow-cyan-600 text-cyan-400 inline-block
                    rounded-full"
          >
            Websites | Web Applications | Databases
          </p>
        </div>
        <div className="flex flex-col items-center mx-14 md:mx-20 lg:mx-30 ">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 justify-items-center">
            {/* business  */}
            <div
              className="w-[300px] xl:w-[400px] min-w-0 h-auto p-5 shadow-xl hover:shadow-2xl group/outer duration-500 border-t-4 rounded-xl
                    hover:border-t-2  border-t-cyan-800 hover:-translate-y-5"
            >
              <p
                className="text-md md:text-lg font-bold font-sans my-4 bg-cyan-50 hover:bg-cyan-100 px-4 rounded-full
                         inline-block py-1"
              >
                01 / Service
              </p>
              <img
                src="/images/business.png"
                className="w-full h-[250px]"
                alt=""
              />
              <div>
                <h1 className="text-lg md:text-xl lg:text-2xl font-bold font-sans my-3">
                  Business Websites
                </h1>
                <p className="line-clamp-4">
                  Professional and modern websites for companies, shops,
                  organizations, and local businesses
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 my-5 border-b pb-4 border-olive-300">
                  <p className="bg-cyan-100 px-3 py-1 text-black text-sm md:text-md group-hover/outer:bg-cyan-200 duration-500 font-semibold font-sans rounded-full flex gap-2 items-center">
                    <MonitorSmartphone size={16} className="text-cyan-900" />
                    Responsive
                  </p>
                  <p className="bg-cyan-100 px-3 py-1 text-black text-sm md:text-md group-hover/outer:bg-cyan-200 duration-500 font-semibold font-sans rounded-full flex gap-2 items-center">
                    <Zap size={16} className="text-cyan-900" />
                    Fast
                  </p>
                  <p className="bg-cyan-100 px-3 py-1 text-black text-sm md:text-md group-hover/outer:bg-cyan-200 duration-500 font-semibold font-sans rounded-full flex gap-2 items-center">
                    <Search size={16} className="text-cyan-900" />
                    CEO-Friendly
                  </p>
                </div>
                <div className="flex justify-between group/inner">
                  <p>Explore Service</p>
                  <ArrowUpRight
                    size={20}
                    className="text-cyan-400 group-hover/inner:-translate-y-2 group-hover/inner:translate-x-2 duration-300 "
                  />
                </div>
              </div>
            </div>
            {/* Personal Portfolio Websites  */}
            <div
              className="w-[300px] xl:w-[400px] h-auto group/outer p-5 shadow-xl hover:shadow-2xl duration-500  border-t-4 rounded-xl
                    hover:border-t-8 hover:-translate-y-5 border-t-cyan-800"
            >
              <p
                className="text-md md:text-lg font-bold font-sans my-4 bg-cyan-50 hover:bg-cyan-100 px-4 rounded-full
                         inline-block py-1"
              >
                02 / Service
              </p>
              <img
                src="/images/personalPortfolio.png"
                className="w-full h-[250px]"
                alt=""
              />
              <div>
                <h1 className="text-lg md:text-xl lg:text-2xl font-bold font-sans my-3">
                  Personal Portfolio Websites
                </h1>
                <p className="line-clamp-4">
                  Modern portfolios for developers, designers, freelancers, and
                  professionals.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 my-2 border-b pb-4 border-olive-300">
                  <p className="bg-cyan-100 px-3 text-nowrap py-1 text-black text-sm md:text-md group-hover/outer:bg-cyan-200 duration-500 font-semibold font-sans rounded-full flex gap-2 items-center">
                    <Code2 size={16} className="text-cyan-900" />
                    Clean Design
                  </p>
                  <p className="bg-cyan-100 px-3 text-nowrap py-1 text-black text-sm md:text-md group-hover/outer:bg-cyan-200 duration-500 font-semibold font-sans rounded-full flex gap-2 items-center">
                    <GemIcon size={16} className="text-cyan-900" />
                    Modern UI
                  </p>
                  <p className="bg-cyan-100 px-3 text-nowrap py-1 text-black text-sm md:text-md group-hover/outer:bg-cyan-200 duration-500 font-semibold font-sans rounded-full flex gap-2 items-center">
                    <Search size={16} className="text-cyan-900" />
                    CEO-Friendly
                  </p>
                </div>
                <div className="flex justify-between group/inner">
                  <p>Explore Service</p>
                  <ArrowUpRight
                    size={20}
                    className="text-cyan-400 group-hover/inner:-translate-y-2 group-hover/inner:translate-x-2 duration-300 "
                  />
                </div>
              </div>
            </div>
            {/* Landing Pages  */}
            <div
              className="w-[300px] xl:w-[400px] h-auto group p-5 shadow-xl hover:shadow-2xl duration-500  border-t-4 rounded-xl
                    hover:border-t-8 hover:scale-105 border-t-cyan-800"
            >
              <p
                className="text-md md:text-lg font-bold font-sans my-4 bg-cyan-50 hover:bg-cyan-100 px-4 rounded-full
                         inline-block py-1"
              >
                03 / Service
              </p>
              <img
                src="/images/landingPages.png"
                className="w-full h-[250px]"
                alt=""
              />
              <div>
                <h1 className="text-lg md:text-xl lg:text-2xl font-bold font-sans my-3">
                  Landing Pages
                </h1>
                <p className="line-clamp-4">
                  Attractive landing pages designed to present products, promote
                  services, and encourage visitors to take action.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 my-2 border-b pb-4 border-olive-300">
                  <p className="bg-cyan-100 px-3 text-nowrap py-1 text-black text-sm md:text-md group-hover/outer:bg-cyan-200 duration-500 font-semibold font-sans rounded-full flex gap-2 items-center">
                    <TrendingUp size={16} className="text-cyan-900" />
                    High Conversion
                  </p>
                  <p className="bg-cyan-100 px-3 text-nowrap py-1 text-black text-sm md:text-md group-hover/outer:bg-cyan-200 duration-500 font-semibold font-sans rounded-full flex gap-2 items-center">
                    <ZapIcon size={16} className="text-cyan-900" />
                    Modern Design
                  </p>
                  <p className="bg-cyan-100 px-3 text-nowrap py-1 text-black text-sm md:text-md group-hover/outer:bg-cyan-200 duration-500 font-semibold font-sans rounded-full flex gap-2 items-center">
                    <MonitorSmartphone size={16} className="text-cyan-900" />
                    Full Responsive
                  </p>
                </div>
                <div className="flex justify-between group/inner">
                  <p>Explore Service</p>
                  <ArrowUpRight
                    size={20}
                    className="text-cyan-400 group-hover/inner:-translate-y-2 group-hover/inner:translate-x-2 duration-300 "
                  />
                </div>
              </div>
            </div>
            {/* Web Applications */}
            <div
              className="w-[300px] xl:w-[400px] h-auto group p-5 shadow-xl hover:shadow-2xl duration-500  border-t-4 rounded-xl
                    hover:border-t-8 hover:-translate-y-5 border-t-cyan-800 mt-0 md:mt-8"
            >
              <p
                className="text-md md:text-lg font-bold font-sans my-4 bg-cyan-50 hover:bg-cyan-100 px-4 rounded-full
                         inline-block py-1"
              >
                04 / Service
              </p>
              <img
                src="/images/WebApps.png"
                className="w-full h-[250px]"
                alt=""
              />
              <div className="">
                <h1 className="text-lg md:text-xl lg:text-2xl font-bold font-sans my-3">
                  Web Applications
                </h1>
                <p className="line-clamp-4">
                  Interactive applications with features such as dashboards,
                  forms, data management, and user interfaces.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 my-2 border-b pb-4 border-olive-300">
                  <p className="bg-cyan-100 px-3 text-nowrap py-1 text-black text-sm md:text-md group-hover/outer:bg-cyan-200 duration-500 font-semibold font-sans rounded-full flex gap-2 items-center">
                    <Code2 size={16} className="text-cyan-900" />
                    Scalable
                  </p>
                  <p className="bg-cyan-100 px-3 text-nowrap py-1 text-black text-sm md:text-md group-hover/outer:bg-cyan-200 duration-500 font-semibold font-sans rounded-full flex gap-2 items-center">
                    <ShieldCheck size={16} className="text-cyan-900" />
                    Secure
                  </p>
                  <p className="bg-cyan-100 px-3 text-nowrap py-1 text-black text-sm md:text-md group-hover/outer:bg-cyan-200 duration-500 font-semibold font-sans rounded-full flex gap-2 items-center">
                    <Database size={16} className="text-cyan-900" />
                    Reliable
                  </p>
                </div>
                <div className="flex justify-between group/inner">
                  <p>Explore Service</p>
                  <ArrowUpRight
                    size={20}
                    className="text-cyan-400 group-hover/inner:-translate-y-2 group-hover/inner:translate-x-2 duration-300 "
                  />
                </div>
              </div>
            </div>
            {/*Website Redesign */}
            <div
              className="w-[300px] xl:w-[400px] group h-auto p-5 shadow-xl hover:shadow-2xl duration-500  border-t-4 rounded-xl
                    hover:border-t-8 hover:-translate-y-5 border-t-cyan-800 mt-0 md:mt-8"
            >
              <p
                className="text-md md:text-lg font-bold font-sans my-4 bg-cyan-50 hover:bg-cyan-100 px-4 rounded-full
                         inline-block py-1"
              >
                05 / Service
              </p>
              <img
                src="/images/WebsiteDesign.png"
                className="w-full h-[250px]"
                alt=""
              />
              <div>
                <h1 className="text-lg md:text-xl lg:text-2xl font-bold font-sans my-3">
                  Website Redesign
                </h1>
                <p className="line-clamp-4">
                  Improving existing websites through better layouts, modern
                  interfaces, responsiveness, and usability.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 my-2 border-b pb-4 border-olive-300">
                  <p className="bg-cyan-100 px-3 text-nowrap py-1 text-black text-sm md:text-md group-hover/outer:bg-cyan-200 duration-500 font-semibold font-sans rounded-full flex gap-2 items-center">
                    <Palette size={16} className="text-cyan-900" />
                    Modern Look
                  </p>
                  <p className="bg-cyan-100 px-3 text-nowrap py-1 text-black text-sm md:text-md group-hover/outer:bg-cyan-200 duration-500 font-semibold font-sans rounded-full flex gap-2 items-center">
                    <Zap size={16} className="text-cyan-900" />
                    Better Performance
                  </p>
                  <p className="bg-cyan-100 px-3 text-nowrap py-1 text-black text-sm md:text-md group-hover/outer:bg-cyan-200 duration-500 font-semibold font-sans rounded-full flex gap-2 items-center">
                    <SmartphoneIcon size={16} className="text-cyan-900" />
                    Mobile-First
                  </p>
                </div>
                <div className="flex justify-between group/inner">
                  <p>Explore Service</p>
                  <ArrowUpRight
                    size={20}
                    className="text-cyan-400 group-hover/inner:-translate-y-2 group-hover/inner:translate-x-2 duration-300 "
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Languages and tools i use  */}
      <section>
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
      </section>
      {/* features and benefits  */}
      <FeaturesBenefits />

      {/* Development process  */}
      <DevelopmentProcess />

      {/* why work with me  */}

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-3 md:px-8 space-y-5  place-items-center">
          <h1
            className="text-center text-lg md:text-2xl lg:text-3xl xl:text-4xl
                font-bold font-snas mb-8"
          >
            Why work with me?
          </h1>
          <p className="max-w-2xl mx-auto text-center text-lg font-sans text-gray-500 leading-relaxed">
            Great websites are built with attention to detail, thoughtful
            development, and meaningful collaboration.
          </p>
          <ul className=" mx-auto flex-col flex border-l-2 p-4 border-cyan-400/30  pl-0 md:pl-7 space-y-10">
            <div>
              <p
                className="inline-block bg-cyan-300 border-cyan-500 size-2.5 shadow-2xl  rounded-full
                                    md:-ml-[34px] -ml-2 -mb-3 absolute"
              ></p>
              <li
                className=" items-center border border-cyan-300/60 p-4 shadow-[0_8px_30px_rgba(0,0,0,0.08)] rounded-xl
                        hover:-translate-y-1 duration-300"
              >
                <p className="text-lg md:text-xl font-bold font-sans">
                  Attention to Detail
                </p>
                <p className="font-sans font-semibold">
                  {" "}
                  I care about every element of the user experience.
                </p>
              </li>
            </div>

            <div>
              <p
                className="inline-block bg-cyan-300 border-cyan-500 size-2.5 shadow-2xl  rounded-full
                                    md:-ml-[34px] -ml-2 -mb-3 absolute"
              ></p>
              <li
                className=" items-center border border-cyan-300/60 p-4 shadow-[0_8px_30px_rgba(0,0,0,0.08)] rounded-xl
                        hover:-translate-y-1 duration-300"
              >
                <p className="text-lg md:text-xl font-bold font-sans">
                  Responsive First
                </p>
                <p className="font-sans font-semibold">
                  {" "}
                  I make sure websites work across different screen sizes.
                </p>
              </li>
            </div>

            <div>
              <p
                className="inline-block bg-cyan-300 border-cyan-500 size-2.5 shadow-2xl  rounded-full
                                    md:-ml-[34px] -ml-2 -mb-3 absolute"
              ></p>
              <li
                className=" items-center border border-cyan-300/60 p-4 shadow-[0_8px_30px_rgba(0,0,0,0.08)] rounded-xl
                        hover:-translate-y-1 duration-300"
              >
                <p className="text-lg md:text-xl font-bold font-sans">
                  Modern Technologies
                </p>
                <p className="font-sans font-semibold">
                  {" "}
                  I use modern tools and development practices.
                </p>
              </li>
            </div>
            <div>
              <p
                className="inline-block bg-cyan-300 border-cyan-500 size-2.5 shadow-2xl  rounded-full
                                    md:-ml-[34px] -ml-2 -mb-3 absolute"
              ></p>
              <li
                className=" items-center border border-cyan-300/60 p-4 shadow-[0_8px_30px_rgba(0,0,0,0.08)] rounded-xl
                        hover:-translate-y-1 duration-300"
              >
                <p className="text-lg md:text-xl font-bold font-sans">
                  Communication{" "}
                </p>
                <p className="font-sans font-semibold">
                  {" "}
                  I value understanding client requirements and maintaining
                  clear communication.
                </p>
              </li>
            </div>
            <div>
              <p
                className="inline-block bg-cyan-300 border-cyan-500 size-2.5 shadow-2xl  rounded-full
                                    md:-ml-[34px] -ml-2 -mb-3 absolute"
              ></p>
              <li
                className=" items-center border border-cyan-300/60 p-4 shadow-[0_8px_30px_rgba(0,0,0,0.08)] rounded-xl
                        hover:-translate-y-1 duration-300"
              >
                <p className="text-lg md:text-xl font-bold font-sans">
                  User-Centered Approach
                </p>
                <p className="font-sans font-semibold">
                  I focus on creating intuitive, accessible, and easy-to-use
                  experiences that put users first.
                </p>
              </li>
            </div>
            <div>
              <p
                className="inline-block bg-cyan-300 border-cyan-500 size-2.5 shadow-[0_8px_30px_rgba(0,0,0,0.08)]  rounded-full
                                    md:-ml-[34px] -ml-2 -mb-3 absolute"
              ></p>
              <li
                className=" items-center border border-cyan-300/60 p-4 shadow-2xl rounded-xl
                       hover:-translate-y-1 duration-300 "
              >
                <p className="text-lg md:text-xl font-bold font-sans">
                  Continuous Learning
                </p>
                <span className="font-sans font-semibold">
                  I continuously improve my skills and stay curious about new
                  technologies and better ways to build for the web.
                </span>
              </li>
            </div>
          </ul>
        </div>
      </section>
      {/* contact section  */}
      <section className="px-8 bg-cyan-50 md:px-32 md:mt-10 lg:mt-17 mask-t-from-95%">
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 py-6
                "
        >
          <div className="place-items-center">
            <img
              src="/images/meDesktop.png"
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
                  Have a Website Idea?
                </p>
                <p
                  className="text-wrap text-lg mt-10 text-center"
                  color="#0F172A"
                >
                  Let's discuss your project, understand your requirements, and
                  work together to bring your idea to life.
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
                <Send size={17} className="group-hover:scale-150 duration-500"/>
              </Link>
              </div>
            </div>
          </div>
          <div>
            <img
              src="/images/modern.png"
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

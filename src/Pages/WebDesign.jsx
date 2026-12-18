import {
  ArrowRight,
  ArrowUpRight,
  Atom,
  CircleCheck,
  Code2,
  Code2Icon,
  GemIcon,
  LayoutTemplate,
  Lightbulb,
  Monitor,
  Palette,
  PanelsTopLeft,
  PenTool,
  RefreshCw,
  Search,
  Send,
  Smartphone,
  Sparkles,
  View,
  Wind,
  Workflow,
} from "lucide-react";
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
  SiWhatsapp,
  SiYoutube,
} from "react-icons/si";
import { Link } from "react-router-dom";
import ResponsiveNavbar from "../Component/ResponsiveNavbar";
import ContactPage from "./ContactPage";
export default function WebDesign() {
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
                <span className="font-bold text-cyan-800">Web Design</span>
              </p>
              <div
                className="flex items-center w-[240px] gap-3 border border-cyan-200 shadow-2xl rounded-full px-1 place-content-center
                     py-1 font-bold text-sm my-5 bg-cyan-50 "
              >
                <Code2Icon size={15} />
                Web Design - Balkh
              </div>
            </div>
            <div>
              <h1 className="text-wrap text-lg md:text-xl lg:text-4xl xl:text-5xl font-bold font-sans my-7">
                Design That Makes Your{" "}
                <span className="text-cyan-500">Brand Stand Out.</span>
              </h1>
              <p className="font-semibold font-sans text-md md:text-lg">
                I create modern, user-friendly, and visually appealing designs
                that transform ideas into meaningful digital experiences.
              </p>
              <div className="flex gap-5 my-8">
                <button className="flex gap-2 items-center bg-cyan-200 px-2 md:px-5 py-0 md:py-2 rounded-full text-black font-light md:font-bold">
                  <View className="size-3.5 md:size-6" />
                  View My Work
                </button>
                <button className="flex items-center gap-4 border border-cyan-300 px-5 py-2 rounded-full text-black font-light md:font-bold">
                  <SiWhatsapp className="text-cyan-400 size-3.5 md:size-6 " />
                  Let's Talk
                </button>
              </div>
              {/* boxes  */}
              <div className="mt-3 md:mt-12">
                <div className="flex gap-2 hover:bg-cyan-300 duration-500 bg-cyan-100 px-8 py-2 rounded-full place-content-center w-[300px] md:w-[400px]">
                  <GemIcon className="text-cyan-500 font-light md:font-bold" />
                  <h1 className="text-md md:text-lg font-bold font-sans">
                    Modern Design with Figma
                  </h1>
                </div>
              </div>
            </div>
          </div>
          <div className="place-content-center place-items-center mt-4">
            <img
              src="/images/herodesing.png"
              className="rounded-xl w-[360px] h-[360px] md:w-[600px] md:h-[520px] hover:shadow-xl duration-700"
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
      {/* why work with me  */}

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-3 md:px-8 space-y-5  place-items-center">
          <h1
            className="text-center text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900
                font-snas mb-8"
          >
            Design Services
          </h1>
          <p className="max-w-2xl mx-auto text-center text-lg font-sans text-gray-500 leading-relaxed">
            From creative concepts to polished interfaces, I create modern,
            intuitive, and visually engaging digital experiences
          </p>
          <ul className="mx-auto flex-col flex border-l-2 p-4 border-cyan-400/30  pl-0 md:pl-7 space-y-10">
            <div>
              <p
                className="inline-block bg-cyan-300 border-cyan-500 size-2.5 shadow-2xl  rounded-full
                                    md:-ml-[34px] -ml-2 -mb-3 absolute"
              ></p>
              <li
                className=" items-center border border-cyan-300/60 p-4 shadow-[0_8px_30px_rgba(0,0,0,0.08)] rounded-xl
                        hover:-translate-y-1 duration-300 relative"
              >
                <p className="text-lg md:text-xl font-bold font-sans">
                  UI Design
                </p>
                <PanelsTopLeft
                  size={30}
                  className="text-cyan-300 absolute opacity-0 md:opacity-100 -top-3 -right-3  place-content-end"
                />
                <p className="font-sans font-semibold">
                  {" "}
                  From creative concepts to polished interfaces, I design
                  modern, intuitive, and visually engaging digital experiences
                </p>
              </li>
            </div>

            <div>
              <p
                className="inline-block bg-cyan-300 border-cyan-500 size-2.5 shadow-2xl  rounded-full
                                    md:-ml-[34px] -ml-2 -mb-3 absolute"
              ></p>
              <li
                className=" items-center border border-cyan-300/60 p-4 relative shadow-[0_8px_30px_rgba(0,0,0,0.08)] rounded-xl
                        hover:-translate-y-1 duration-300"
              >
                <p className="text-lg md:text-xl font-bold font-sans">
                  UX Design
                </p>
                <Workflow
                  size={30}
                  className="text-cyan-300 absolute opacity-0 md:opacity-100 -top-3 -right-3  place-content-end"
                />
                <p className="font-sans font-semibold">
                  {" "}
                  Designing intuitive user experiences that help users navigate
                  websites smoothly and accomplish their goals effortlessly.
                </p>
              </li>
            </div>

            <div>
              <p
                className="inline-block bg-cyan-300 border-cyan-500 size-2.5 shadow-2xl  rounded-full
                                    md:-ml-[34px] -ml-2 -mb-3 absolute"
              ></p>
              <li
                className=" items-center border border-cyan-300/60 relative p-4 shadow-[0_8px_30px_rgba(0,0,0,0.08)] rounded-xl
                        hover:-translate-y-1 duration-300"
              >
                <p className="text-lg md:text-xl font-bold font-sans">
                  Website Design
                </p>
                <Monitor
                  size={30}
                  className="text-cyan-300 absolute opacity-0 md:opacity-100 -top-3 -right-3  place-content-end"
                />
                <p className="font-sans font-semibold">
                  {" "}
                  Designing professional, engaging, and well-structured websites
                  that represent brands and connect with their audiences.
                </p>
              </li>
            </div>
            <div>
              <p
                className="inline-block bg-cyan-300 border-cyan-500 size-2.5 shadow-2xl  rounded-full
                                    md:-ml-[34px] -ml-2 -mb-3 absolute"
              ></p>
              <li
                className=" items-center border border-cyan-300/60 p-4 relative shadow-[0_8px_30px_rgba(0,0,0,0.08)] rounded-xl
                        hover:-translate-y-1 duration-300"
              >
                <p className="text-lg md:text-xl font-bold font-sans">
                  Landing Page Design{" "}
                </p>
                <LayoutTemplate
                  size={30}
                  className="text-cyan-300 absolute opacity-0 md:opacity-100 -top-3 -right-3  place-content-end"
                />
                <p className="font-sans font-semibold">
                  {" "}
                  Creating focused and compelling landing pages that communicate
                  clear messages and encourage visitors to take action.
                </p>
              </li>
            </div>
            <div>
              <p
                className="inline-block bg-cyan-300 border-cyan-500 size-2.5 shadow-2xl  rounded-full
                                    md:-ml-[34px] -ml-2 -mb-3 absolute"
              ></p>
              <li
                className=" items-center border border-cyan-300/60 p-4 relative shadow-[0_8px_30px_rgba(0,0,0,0.08)] rounded-xl
                        hover:-translate-y-1 duration-300"
              >
                <p className="text-lg md:text-xl font-bold font-sans">
                  Responsive Design
                </p>
                <Smartphone
                  size={30}
                  className="text-cyan-300 absolute opacity-0 md:opacity-100 -top-3 -right-3  place-content-end"
                />
                <p className="font-sans font-semibold">
                  Building adaptable layouts that provide a consistent and
                  seamless experience across desktops, tablets, and mobile
                  devices.
                </p>
              </li>
            </div>
            <div>
              <p
                className="inline-block bg-cyan-300 border-cyan-500 size-2.5 shadow-[0_8px_30px_rgba(0,0,0,0.08)]  rounded-full
                                    md:-ml-[34px] -ml-2 -mb-3 absolute"
              ></p>
              <li
                className=" items-center border border-cyan-300/60 relative p-4 shadow-2xl rounded-xl
                       hover:-translate-y-1 duration-300 "
              >
                <p className="text-lg md:text-xl font-bold font-sans">
                  Website Redesign
                </p>
                <RefreshCw
                  size={30}
                  className="text-cyan-300 absolute opacity-0 md:opacity-100 -top-3 -right-3  place-content-end"
                />
                <span className="font-sans font-semibold">
                  Improving existing website layouts, visual appearance, and
                  usability to create a more modern and effective experience.
                </span>
              </li>
            </div>
          </ul>
        </div>
      </section>
      {/* Design Process  */}
      <section className="relative overflow-hidden bg-white px-5 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          {/* Section Heading */}
          <div className="mb-16 text-center">
            <div className="inline-flex items-center gap-3 rounded-full border border-cyan-200 bg-cyan-50 px-6 py-3 mb-7">
              <Sparkles size={24} className="text-cyan-500" />
              <span className="font-semibold text-cyan-700">My Workflow</span>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900">
              My Design{" "}
              <span className="text-cyan-500 relative">
                Process
                <span className="absolute -bottom-2 left-0 w-full h-1 bg-cyan-400 rounded-full"></span>
              </span>
            </h2>

            <p className="max-w-3xl mx-auto mt-8 text-base md:text-lg leading-relaxed text-slate-600">
              Every great design starts with an idea. I follow a structured
              process to transform concepts into meaningful and user-friendly
              digital experiences.
            </p>
          </div>

          {/* Design Process Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-x-5 gap-y-20 pt-10">
            {/* Step 01 */}
            <div className="relative group">
              <div className="absolute left-1/2 -translate-x-1/2 -top-16 z-10">
                <div className="size-32 rounded-full border-2 border-cyan-300 bg-white p-3 shadow-xl">
                  <div className="size-full rounded-full duration-500 bg-cyan-50 group-hover:bg-cyan-300 flex items-center justify-center">
                    <Lightbulb size={55} className="text-slate-800" />
                  </div>
                </div>
                <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-cyan-500 text-white font-bold px-4 py-1 rounded-lg">
                  01
                </span>
              </div>

              <li className="list-none relative mt-16 min-h-[260px] border border-cyan-300/60 p-6 pt-20 shadow-xl rounded-2xl text-center hover:-translate-y-2 duration-300 hover:border-cyan-500">
                <h3 className="text-xl font-bold font-sans mb-4">
                  Understand Requirements
                </h3>
                <p className="font-sans text-slate-600 leading-relaxed">
                  I learn about your goals, target audience, and project needs.
                </p>
              </li>
              <ArrowRight
                size={32}
                className="hidden xl:block absolute top-[-4px] -right-[26px] text-cyan-500"
              />
            </div>

            {/* Step 02 */}
            <div className="relative group">
              <div className="absolute left-1/2 -translate-x-1/2 -top-16 z-10">
                <div className="size-32 rounded-full border-2 border-cyan-300 bg-white p-3 shadow-xl">
                  <div className="size-full rounded-full bg-cyan-50 group-hover:bg-cyan-300 duration-500 flex items-center justify-center">
                    <Search size={55} className="text-slate-800" />
                  </div>
                </div>
                <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-cyan-500 text-white font-bold px-4 py-1 rounded-lg">
                  02
                </span>
              </div>

              <li className="list-none relative mt-16 min-h-[260px] border border-cyan-300/60 p-6 pt-20 shadow-xl rounded-2xl text-center hover:-translate-y-2 duration-300 hover:border-cyan-500">
                <h3 className="text-xl font-bold font-sans mb-4">
                  Research & Planning
                </h3>
                <p className="font-sans text-slate-600 leading-relaxed">
                  I explore ideas, study competitors, and plan the best
                  approach.
                </p>
              </li>
              <ArrowRight
                size={32}
                className="hidden xl:block absolute top-[-4px] -right-[26px] text-cyan-500"
              />
            </div>

            {/* Step 03 */}
            <div className="relative group">
              <div className="absolute left-1/2 -translate-x-1/2 -top-16 z-10">
                <div className="size-32 rounded-full border-2 border-cyan-300 bg-white p-3 shadow-xl">
                  <div className="size-full rounded-full bg-cyan-50 group-hover:bg-cyan-300 duration-500 flex items-center justify-center">
                    <LayoutTemplate size={55} className="text-slate-800" />
                  </div>
                </div>
                <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-cyan-500 text-white font-bold px-4 py-1 rounded-lg">
                  03
                </span>
              </div>

              <li className="list-none relative mt-16 min-h-[260px] border border-cyan-300/60 p-6 pt-20 shadow-xl rounded-2xl text-center hover:-translate-y-2 duration-300 hover:border-cyan-500">
                <h3 className="text-xl font-bold font-sans mb-4">
                  Wireframing
                </h3>
                <p className="font-sans text-slate-600 leading-relaxed">
                  I create simple wireframes to plan the structure and flow.
                </p>
              </li>
              <ArrowRight
                size={32}
                className="hidden xl:block absolute top-[-4px] -right-[26px] text-cyan-500"
              />
            </div>

            {/* Step 04 */}
            <div className="relative group">
              <div className="absolute left-1/2 -translate-x-1/2 -top-16 z-10">
                <div className="size-32 rounded-full border-2 border-cyan-300 bg-white p-3 shadow-xl">
                  <div className="size-full rounded-full bg-cyan-50 group-hover:bg-cyan-300 duration-500 flex items-center justify-center">
                    <Palette size={55} className="text-slate-800" />
                  </div>
                </div>
                <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-cyan-500 text-white font-bold px-4 py-1 rounded-lg">
                  04
                </span>
              </div>

              <li className="list-none relative mt-16 min-h-[260px] border border-cyan-300/60 p-6 pt-20 shadow-xl rounded-2xl text-center hover:-translate-y-2 duration-300 hover:border-cyan-500">
                <h3 className="text-xl font-bold font-sans mb-4">
                  Visual Design
                </h3>
                <p className="font-sans text-slate-600 leading-relaxed">
                  I design beautiful, modern, and consistent interfaces.
                </p>
              </li>
              <ArrowRight
                size={32}
                className="hidden xl:block absolute top-[-4px] -right-[26px] text-cyan-500"
              />
            </div>

            {/* Step 05 */}
            <div className="relative group">
              <div className="absolute left-1/2 -translate-x-1/2 -top-16 z-10">
                <div className="size-32 rounded-full border-2 border-cyan-300 bg-white p-3 shadow-xl">
                  <div className="size-full rounded-full bg-cyan-50 group-hover:bg-cyan-300 duration-500 flex items-center justify-center">
                    <CircleCheck size={55} className="text-slate-800" />
                  </div>
                </div>
                <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-cyan-500 text-white font-bold px-4 py-1 rounded-lg">
                  05
                </span>
              </div>

              <li className="list-none relative mt-16 min-h-[260px] border border-cyan-300/60 p-6 pt-20 shadow-xl rounded-2xl text-center hover:-translate-y-2 duration-300 hover:border-cyan-500">
                <h3 className="text-xl font-bold font-sans mb-4">
                  Review & Refinement
                </h3>
                <p className="font-sans text-slate-600 leading-relaxed">
                  I test, gather feedback, and refine the design for the best
                  result.
                </p>
              </li>
            </div>
          </div>
        </div>
      </section>
      <section className="relative overflow-hidden bg-white px-5 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            {/* Left Side */}
            <div className="relative">
              <div className="inline-flex items-center gap-3 rounded-full border border-cyan-200 bg-cyan-50 px-6 py-3 mb-8">
                <Sparkles size={22} className="text-cyan-500" />
                <span className="font-semibold text-cyan-700">My Toolkit</span>
              </div>

              <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight">
                Tools &<span className="block text-cyan-500">Technologies</span>
                <span className="block">I Work With.</span>
              </h2>

              <p className="max-w-lg mt-8 text-base md:text-lg leading-relaxed text-slate-600">
                The right tools help turn creative ideas into meaningful digital
                experiences. Here are some of the technologies I use throughout
                my design and development workflow.
              </p>

              <div className="mt-10 flex items-center gap-4">
                <div className="h-1 w-16 rounded-full bg-cyan-500"></div>
                <span className="text-sm font-semibold text-slate-500">
                  Design & Development
                </span>
              </div>
            </div>

            {/* Right Side - Technology List */}
            <div className="relative">
              {/* Figma */}
              <div className="group flex items-center gap-5 py-7 border-b border-cyan-200/70 hover:pl-3 duration-300">
                <span className="text-sm font-bold text-cyan-500 w-8">01</span>

                <div className="size-14 shrink-0 flex items-center justify-center rounded-xl bg-cyan-50 text-cyan-600 group-hover:bg-cyan-500 group-hover:text-white duration-300">
                  <PenTool size={30} />
                </div>

                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-bold text-slate-900">
                    Figma
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    Wireframing & Interface Design
                  </p>
                </div>

                <ArrowUpRight
                  size={23}
                  className="text-cyan-500 group-hover:translate-x-1 group-hover:-translate-y-1 duration-300"
                />
              </div>

              {/* HTML5 */}
              <div className="group flex items-center gap-5 py-7 border-b border-cyan-200/70 hover:pl-3 duration-300">
                <span className="text-sm font-bold text-cyan-500 w-8">02</span>

                <div className="size-14 shrink-0 flex items-center justify-center rounded-xl bg-cyan-50 text-cyan-600 group-hover:bg-cyan-500 group-hover:text-white duration-300">
                  <Code2 size={30} />
                </div>

                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-bold text-slate-900">
                    HTML5
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    Semantic Web Structure
                  </p>
                </div>

                <ArrowUpRight
                  size={23}
                  className="text-cyan-500 group-hover:translate-x-1 group-hover:-translate-y-1 duration-300"
                />
              </div>

              {/* Tailwind CSS */}
              <div className="group flex items-center gap-5 py-7 border-b border-cyan-200/70 hover:pl-3 duration-300">
                <span className="text-sm font-bold text-cyan-500 w-8">03</span>

                <div className="size-14 shrink-0 flex items-center justify-center rounded-xl bg-cyan-50 text-cyan-600 group-hover:bg-cyan-500 group-hover:text-white duration-300">
                  <Wind size={30} />
                </div>

                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-bold text-slate-900">
                    Tailwind CSS
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    Responsive UI Styling
                  </p>
                </div>

                <ArrowUpRight
                  size={23}
                  className="text-cyan-500 group-hover:translate-x-1 group-hover:-translate-y-1 duration-300"
                />
              </div>

              {/* React.js */}
              <div className="group flex items-center gap-5 py-7 border-b border-cyan-200/70 hover:pl-3 duration-300">
                <span className="text-sm font-bold text-cyan-500 w-8">04</span>

                <div className="size-14 shrink-0 flex items-center justify-center rounded-xl bg-cyan-50 text-cyan-600 group-hover:bg-cyan-500 group-hover:text-white duration-300">
                  <Atom size={30} />
                </div>

                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-bold text-slate-900">
                    React.js
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    Interactive User Interfaces
                  </p>
                </div>

                <ArrowUpRight
                  size={23}
                  className="text-cyan-500 group-hover:translate-x-1 group-hover:-translate-y-1 duration-300"
                />
              </div>
            </div>
          </div>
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
              src="/images/seconddesinging.png"
              className=" -scale-x-90  h-[300px] mask-r-from-70% mask-l-from-70%"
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
                <Send size={17} />
              </Link>
              </div>
            </div>
          </div>
          <div>
            <img
              src="/images/firtsdesingning.png"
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

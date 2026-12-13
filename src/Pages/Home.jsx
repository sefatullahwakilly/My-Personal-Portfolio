
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaArrowRight,
  FaRegArrowAltCircleUp,
  FaStar,
  FaPhone,
  FaLocationArrow,
  FaRegCopyright,
  FaLinkedinIn,
} from "react-icons/fa";
import { SiTailwindcss, SiGit, SiVite, SiGithub, SiFigma, SiNpm , SiGmail, SiV, SiVectorworks, SiWhatsapp, SiLinkerd, SiFacebook, SiTiktok, SiYoutube} from "react-icons/si";
import ResponsiveNavbar from "../Component/ResponsiveNavbar.jsx";
import Boxes from "../Component/Boxes.jsx";
import HeroImageSlider from "../Component/HeroImageSlider.jsx";
import AnimatedRole from "../Component/AnimatedRole.jsx";
import LanguagesBoxes from '../Component/LanguagesBoxes.jsx'
import { ArrowUpRight } from "lucide-react";
import {Link} from 'react-router-dom'
import ContactModal from "../Component/ContactModal.jsx";
export default function Home() {
    return (
        <section className="w-full items-center ">
            <ResponsiveNavbar />
            <section className="grid grid-cols-1 md:grid-cols-2 p-3 sm:p-5 md:p-8 lg:p-10 mx-14 md:mx-30">
                {/* Hero - text */}
                <div className="min-w-0 p-2 md:p-5">
                    <p className="bg-cyan-50 hidden md:text-sm lg:text-lg px-2 md:px-4 py-1 rounded-full md:inline-block">السلام عليكم / سلام 👋 (Asalamualikum / Salam) there, I am</p>
                    <h1 className="text-2xl md:text-3xl lg:text-5xl xl:text-6xl font-bold p-2" color="#0F172A">
                        Sefatullah Wakilly
                    </h1>
                    {/* Animated Role */}
                    <h2 className="text-xl sm:text-2xl md:text-3xl font-bold">
                        <AnimatedRole />
                    </h2>
                    <h5 className="bg-olive-100 my-2 text-center mb-4 md:mb-0 md:my-6 inline-block ml-0 md:ml-5 py-1 px-2 md:px-6 rounded-full  text-sm">Website Developer for Afghan businesses | Web Designer Balkh</h5>
                    <p className="font-serif text-justify pl-2 sm:pl-4 pb-3 text-sm sm:text-base lg:text-lg">
                        I'm a Frontend Web Developer and Software Engineering student at Balkh University,
                        Afghanistan. I enjoy building modern, responsive, and user-friendly web interfaces using
                        HTML, CSS, JavaScript, React.js, and Tailwind CSS. I am continuously improving my skills,
                        working on practical projects, and exploring new technologies to grow as a professional
                        web developer.
                    </p>
                    {/* Statistics */}
                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-5 items-center">
                        <Boxes name={`3+`} text={'Projects'} />
                        <Boxes name={`0`} text={`Clients`} />
                        <Boxes name={'8+'} text={'Months'} />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-4">
                        <div className="flex flex-col xl:flex-row gap-3 sm:gap-5 mt-5">
                            {/* <button for="contactId" className="bg-cyan-800 text-nowrap px-16 py-3 rounded-full font-bold hover:bg-cyan-950 text-md text-white">
                                Contact Me
                            </button> */}

                            <ContactModal/>

                            <button className="outline outline-cyan-900 flex gap-2 hover:bg-cyan-900 duration-500 text-nowrap px-10 py-3 rounded-full font-bold text-md hover:text-white">
                                <SiV size={20}/>
                                View My Work
                            </button>

                            <button className="bg-cyan-800 text-nowrap flex gap-2 px-16 py-3 rounded-full hover:bg-cyan-950 font-bold text-md text-white">
                               <SiVectorworks size={20}/>
                                Services
                            </button>
                        </div>
                    </div>
                </div>
                {/* Hero - image */}
                <div className="place-content-center place-items-center relative min-w-0 w-full">
                    <div className="w-full max-w-[550px] mx-auto min-w-0 ">
                        <HeroImageSlider />
                    </div>
                    <div className="relative -top-10/12 left-5/12 animate-pulse place-items-center place-content-center w-40 h-40 rounded-full outline-blue-200/50 outline-2">
                        <div className="absolute top-9 animate-spin place-items-center place-content-center w-30 h-30 rounded-full outline-blue-200/50 outline-2">
                            <div className="absolute top-9 place-items-center place-content-center w-20 h-20 rounded-full outline-blue-200 outline-2">
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* balkh University  */}
            <section  className="relative">
                <div className="w-[100px] h-[100px] rounded-full bg-yellow-500 hidden xl:flex absolute top-0 left-44
                blur-2xl">

                </div>
                <div className="my-4 md:my-16 h-auto mx-14 md:mx-30 p-4 md:p-8 bg-cyan-900
                text-white rounded-3xl hover:scale-105 duration-500 shadow-2xl">
                    <p className="text-xl md:text-3xl lg:text-4xl text-center font-bold font-serif
                    ">Balkh University</p>
                    <h2 className="text-lg md:text-2xl lg:text-3xl text-center font-serif
                    "> Computer Science - Software Engineering Student</h2>
                </div>
                <div className="w-[100px] h-[100px] rounded-full bg-yellow-500 hidden xl:flex absolute top-0 right-44
                blur-2xl">

                </div>
            </section>
            {/* languages and tools  */}
            <section  className="">
                <div className="items-center content-center mx-14 md:mx-30 mt-20">
                    <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-center">Languages And Tools I Use</h1>
                    <div className="mt-5">
                        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-5">

                            <LanguagesBoxes name="HTML5" icon={FaHtml5} color="#E34F26" />

                            <LanguagesBoxes name="CSS3" icon={FaCss3Alt} color="#1572B6" />

                            <LanguagesBoxes name="JavaScript" icon={FaJs} color="#F7DF1E" />

                            <LanguagesBoxes name="React.js" icon={FaReact} color="#61DAFB" />

                            <LanguagesBoxes name="Tailwind CSS" icon={SiTailwindcss} color="#06B6D4" />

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
            <section  className="grid grid-cols-1 gap-5 p-3 sm:p-5 md:p-8 lg:p-10 mx-14 mt-10 md:mt-14 md:mx-30
            place-content-center place-items-center">
                                {/* info  */}
                   <div className="flex flex-col items-center">
                        <h1 className="text-lg md:text-xl lg:text-2xl xl:text-4xl font-sans font-semibold text-center ">Website Designer for Afghan Businesses | Web Developer Balkh</h1>
                        <p className="px-6 md:px-30 lg:px-50 xl:px-70 text-wrap mt-3 md:mt-6 text-xs md:text-md lg:text-lg font-sans text-center">
                            As a professional website designer and web developer in Afghanistan,
                            I provide complete web solutions for Afghan businesses in Balkh and across Afghanistan.
                            From website design and domain registration to hosting setup, database development,
                            mobile app development, social media services -
                            I provide all the services Afghan businesses need to succeed online.
                        </p>
                   </div>
                   {/* cards  */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ">
                        <div className="p-4 shadow-xl rounded-xl hover:scale-105 duration-500 hover:shadow-2xl hover:border-t-4 border-t">
                            <img src="images/webDesign.png"
                            className=" rounded-xl"
                            alt="images/webDesign.png" />
                           <div className="p-4">
                                <h1 className="text-lg md:text-xl font-semibold font-sans py-2">Website Design</h1>
                                <p>
                                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Iste, deleniti quisquam.
                                    Ipsa placeat temporibus quis at mollitia dicta fugit architecto
                                </p>
                           </div>
                        </div>
                        <div className="p-4 shadow-xl rounded-xl hover:scale-105 duration-500 hover:shadow-2xl hover:border-t-4 border-t">
                            <img src="images/WebAppsDevelopment.png"
                            className=" rounded-xl"
                             alt="images/WebAppsDevelopment.png" />
                           <div className="p-4">
                                 <h1 className="text-lg md:text-xl font-semibold font-sans py-2">Desktop Application Development</h1>
                                <p>
                                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Iste, deleniti quisquam.
                                    Ipsa placeat temporibus quis at mollitia dicta fugit architecto
                                </p>
                           </div>
                        </div>
                        <div className="p-4 shadow-xl rounded-xl hover:scale-105  duration-500 hover:shadow-2xl hover:border-t-4 border-t">
                            <img src="images/mobileAppDesign.png"
                            className=" rounded-xl"
                             alt="images/mobileAppDesign.png" />
                           <div className="p-4">
                                 <h1 className="text-lg md:text-xl font-semibold font-sans py-2">Mobile Application Development</h1>
                                <p>
                                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Iste, deleniti quisquam.
                                    Ipsa placeat temporibus quis at mollitia dicta fugit architecto
                                </p>
                           </div>
                        </div>
                         <div className="p-4 shadow-xl rounded-xl hover:scale-105 duration-500 hover:shadow-2xl hover:border-t-4 border-t">
                            <img src="images/WebAppsDevelopment.png"
                            className=" rounded-xl"
                             alt="images/WebAppsDevelopment.png" />
                           <div className="p-4">
                                 <h1 className="text-lg md:text-xl font-semibold font-sans py-2">Computational Services</h1>
                                <p>
                                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Iste, deleniti quisquam.
                                    Ipsa placeat temporibus quis at mollitia dicta fugit architecto
                                </p>
                           </div>
                        </div>
                    </div>
                    <button className="bg-cyan-100 border border-cyan-500 px-8 py-2 w-60 h-10 rounded-full font-semibold font-sans group
                    flex gap-4 place-content-center place-items-center hover:bg-cyan-200">
                        View All Serivces
                        <FaArrowRight size={14} className="group-hover:translate-x-2 duration-300" />
                    </button>

            </section>

             {/* Featured Projects section  */}
            <section  className="grid grid-cols-1 gap-5 p-3 sm:p-5 md:p-8 lg:p-10 mx-14 mt-10 md:mt-14 md:mx-30
            place-content-center place-items-center">
                                {/* info  */}
                <div className="flex flex-col items-center">
                    <h1 className="text-lg md:text-xl lg:text-2xl xl:text-4xl font-sans font-bold text-center ">Featured Projects</h1>
                    <p className="px-6 md:px-30 lg:px-50 xl:px-70 text-wrap  md:mt-6 text-xs md:text-md lg:text-lg font-sans text-center">
                        A selection of recent work across products and brands.
                    </p>
                </div>
                   {/* cards  */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 ">
                        <div className="p-4 shadow-xl rounded-xl hover:scale-105 duration-500 hover:shadow-2xl hover:border-t-4 border-t">
                            <img src="images/EasyCount.png"
                            className=" rounded-xl"
                            alt="images/EasyCount.png" />
                           <div className="p-4">
                                <h1 className="text-lg md:text-xl font-semibold font-sans py-2">EasyCount</h1>
                                <p>
                                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Iste, deleniti quisquam.
                                    Ipsa placeat temporibus quis at mollitia dicta fugit architecto
                                </p>
                                <div className="flex gap-4 mt-5">
                                    <p className="px-2 md:px-3 text-xs md:text-md py-1 rounded-xl shadow-xl font-sans font-semibold bg-olive-50 border border-olive-200/80">HTML5</p>
                                    <p className="px-2 md:px-3 text-xs md:text-md py-1 rounded-xl shadow-xl font-sans font-semibold bg-olive-50 border border-olive-200/80">CSS3</p>
                                    <p className="px-2 md:px-3 text-xs md:text-md py-1 rounded-xl shadow-xl font-sans font-semibold bg-olive-50 border border-olive-200/80">JavaScript</p>
                                </div>

                                    <a href="http://localhost:5175" className="flex mt-5  text-cyan-500 duration-500 hover:underline  gap-3 items-center cursor-pointer group" target="_blank"
                                     rel="noopener noreferrer" >
                                        View Project
                                        <ArrowUpRight size={14} className="group-hover:-translate-y-1 duration-300" />
                                    </a>
                           </div>
                        </div>
                        <div className="p-4 shadow-xl rounded-xl hover:scale-105 duration-500 hover:shadow-2xl hover:border-t-4 border-t">
                            <img src="images/pharmacyManagement.png"
                            className=" rounded-xl"
                            alt="images/EasyCount.png" />
                           <div className="p-4">
                                <h1 className="text-lg md:text-xl font-semibold font-sans py-2">Pharmacy Management System</h1>
                                <p>
                                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Iste, deleniti quisquam.
                                    Ipsa placeat temporibus quis at mollitia dicta fugit architecto
                                </p>
                                <div className="flex gap-4 mt-5">
                                    <p className="px-2 md:px-3 text-xs md:text-md py-1 rounded-xl shadow-xl font-sans font-semibold bg-olive-50 border border-olive-200/80">HTML5</p>
                                    <p className="px-2 md:px-3 text-xs md:text-md py-1 rounded-xl shadow-xl font-sans font-semibold bg-olive-50 border border-olive-200/80">CSS3</p>
                                    <p className="px-2 md:px-3 text-xs md:text-md py-1 rounded-xl shadow-xl font-sans font-semibold bg-olive-50 border border-olive-200/80">JavaScript</p>
                                </div>
                                <a href="file:///C:/Users/Administrator/Desktop/MainPharmacyManaementSystem/PharmacyManagementSystemSite/second.html"
                                rel="noopener noreferrer" target="_blank" className="flex mt-5 text-cyan-500 duration-500 hover:underline  gap-3 items-center cursor-pointer group">
                                    View Project
                                  <ArrowUpRight size={14} className="group-hover:-translate-y-1 duration-300" />
                                </a>
                           </div>
                        </div>
                        <div className="p-4 shadow-xl rounded-xl hover:scale-105 duration-500 hover:shadow-2xl hover:border-t-4 border-t">
                            <img src="images/myPortfolio.png"
                            className=" rounded-xl"
                            alt="images/EasyCount.png" />
                           <div className="p-4">
                                <h1 className="text-lg md:text-xl font-semibold font-sans py-2">My Personal Portfolio</h1>
                                <p>
                                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Iste, deleniti quisquam.
                                    Ipsa placeat temporibus quis at mollitia dicta fugit architecto
                                </p>
                                <div className="flex gap-4 mt-5">
                                    <p className="px-2 md:px-3 text-xs md:text-md py-1 rounded-xl shadow-xl font-sans font-semibold bg-olive-50 border border-olive-200/80">HTML5</p>
                                    <p className="px-2 md:px-3 text-xs md:text-md py-1 rounded-xl shadow-xl font-sans font-semibold bg-olive-50 border border-olive-200/80">CSS3</p>
                                    <p className="px-2 md:px-3 text-xs md:text-md py-1 rounded-xl shadow-xl font-sans font-semibold bg-olive-50 border border-olive-200/80">JavaScript</p>
                                </div>
                                <li className="flex mt-5 text-cyan-500 duration-500 hover:underline  gap-3 items-center cursor-pointer group">
                                    View Project
                                  <ArrowUpRight size={14} className="group-hover:-translate-y-1 duration-300" />
                                </li>
                           </div>
                        </div>
                         <div className="p-4 shadow-xl rounded-xl hover:scale-105 duration-500 hover:shadow-2xl hover:border-t-4 border-t">
                            <img src="images/Designing.png"
                            className=" rounded-xl"
                            alt="images/EasyCount.png" />
                           <div className="p-4">
                                <h1 className="text-lg md:text-xl font-semibold font-sans py-2">Designing</h1>
                                <p>
                                    Lorem ipsum, dolor sit amet consectetur adipisicing elit. Iste, deleniti quisquam.
                                    Ipsa placeat temporibus quis at mollitia dicta fugit architecto
                                </p>
                                <div className="flex gap-4 mt-5">
                                    <p className="px-2 md:px-3 text-xs md:text-md py-1 rounded-xl shadow-xl font-sans font-semibold bg-olive-50 border border-olive-200/80">Figma</p>
                                    <p className="px-2 md:px-3 text-xs md:text-md py-1 rounded-xl shadow-xl font-sans font-semibold bg-olive-50 border border-olive-200/80">AI</p>
                                    <p className="px-2 md:px-3 text-xs md:text-md py-1 rounded-xl shadow-xl font-sans font-semibold bg-olive-50 border border-olive-200/80">Claude AI</p>
                                </div>
                                <li className="flex mt-5 text-cyan-500 duration-500 hover:underline  gap-3 items-center cursor-pointer group">
                                    View Project
                                  <ArrowUpRight size={14} className="group-hover:-translate-y-1 duration-300" />
                                </li>
                           </div>
                        </div>
                    </div>
                    <button className="bg-cyan-100 border border-cyan-500 px-8 py-2 w-60 h-10 rounded-full font-semibold font-sans group
                    flex gap-4 place-content-center place-items-center hover:bg-cyan-200">
                        View All Serivces
                        <FaArrowRight size={14} className="group-hover:translate-x-2 duration-300" />
                    </button>
            </section>
            {/* what Clients says  */}
            <section  className="px-8 md:px-32 mt-20 md:mt-24 lg:mt-30">
                <button className="bg-cyan-100 border-2 border-cyan-300/70 px-5 py-2 text-xs
                    md:text-sm opacity-80 rounded-full font-bold text-center">
                    Exhibition Review
                </button>
                <h1 className="my-4 text-lg md:text-2xl lg:text-3xl xl:text-4xl font-semibold ">What Clients say</h1>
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
                            <FaRegArrowAltCircleUp size={20}/>
                        </button>
                        <button className="px-8 items-center py-2 cursor-pointer rounded-full  border border-cyan-500 flex gap-2
                        font-bold bg-cyan-300/50">
                            Write a review
                        </button>
                    </div>
                </div>
                {/* reviews  */}
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <div className="bg-transparent shadow-2xl border border-cyan-300/30 hover:scale-105 duration-500 rounded-xl p-5">
                        <div className="flex gap-5 ">
                            <img src="images/present.jpg" className="w-12 h-12 rounded-full" alt="" />
                            <div>
                            <h1 className="font-bold">Ahmad Ahmadi</h1>
                                <div className="flex gap-2 items-center">
                                    <p className="text-xs flex flex-2">
                                        <FaStar className="text-amber-400"/>
                                        <FaStar className="text-amber-400"/>
                                        <FaStar className="text-amber-400"/>
                                        <FaStar className="text-amber-400"/>
                                        </p>
                                    <p>2 month ago</p>
                                </div>
                            </div>
                        </div>
                        <div className="flex">
                        </div>
                        <p>
                            Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                                Veritatis inventore, vel esse dolorum officia provident
                                quia est cumque, assumenda veniam sequi. Sequi maxime
                                distinctio consectetur assumenda tempora dignissimos
                                iure autem!
                        </p>
                    </div>
                    <div className="bg-transparent shadow-2xl border border-cyan-300/30 hover:scale-105 duration-500 rounded-xl p-5">
                        <div className="flex gap-5 ">
                            <img src="images/mobileAppDesign.png" className="w-12 h-12 rounded-full" alt="" />
                            <div>
                            <h1 className="font-bold">Samadullah</h1>
                                <div className="flex gap-2 items-center">
                                    <p className="text-xs flex flex-2">
                                        <FaStar className="text-amber-400"/>
                                        <FaStar className="text-amber-400"/>
                                        <FaStar className="text-amber-400"/>
                                        <FaStar className="text-amber-400"/>

                                        </p>
                                    <p>2 days ago</p>
                                </div>
                            </div>
                        </div>
                        <div className="flex">
                        </div>
                        <p>
                            Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                                Veritatis inventore, vel esse dolorum officia provident
                                quia est cumque, assumenda veniam sequi. Sequi maxime
                                distinctio consectetur assumenda tempora dignissimos
                                iure autem!
                        </p>
                    </div>
                    <div className="bg-transparent shadow-2xl border border-cyan-300/30 hover:scale-105 duration-500 rounded-xl p-5">
                        <div className="flex gap-5 ">
                            <img src="images/allTefl.jpg" className="w-12 h-12 rounded-full" alt="" />
                            <div>
                            <h1 className="font-bold">Akram Sarwari</h1>
                                <div className="flex gap-2 items-center">
                                    <p className="text-xs flex flex-2">
                                        <FaStar className="text-amber-400"/>
                                        <FaStar className="text-amber-400"/>
                                        <FaStar className="text-amber-400"/>
                                        <FaStar className="text-amber-400"/>

                                        </p>
                                    <p>4 month ago</p>
                                </div>
                            </div>
                        </div>
                        <div className="flex">
                        </div>
                        <p>
                            Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                                Veritatis inventore, vel esse dolorum officia provident
                                quia est cumque, assumenda veniam sequi. Sequi maxime
                                distinctio consectetur assumenda tempora dignissimos
                                iure autem!
                        </p>
                    </div>
                    <div className="bg-transparent shadow-2xl border border-cyan-300/30 hover:scale-105 duration-500 rounded-xl p-5">
                        <div className="flex gap-5 ">
                            <img src="images/123.jpg" className="w-12 h-12 rounded-full" alt="" />
                            <div>
                            <h1 className="font-bold">Najib Balkhi</h1>
                                <div className="flex gap-2 items-center">
                                    <p className="text-xs flex flex-2">
                                        <FaStar className="text-amber-400"/>
                                        <FaStar className="text-amber-400"/>
                                        <FaStar className="text-amber-400"/>
                                        <FaStar className="text-amber-400"/>

                                        </p>
                                    <p>8 month ago</p>
                                </div>
                            </div>
                        </div>
                        <div className="flex">
                        </div>
                        <p>
                            Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                                Veritatis inventore, vel esse dolorum officia provident
                                quia est cumque, assumenda veniam sequi. Sequi maxime
                                distinctio consectetur assumenda tempora dignissimos
                                iure autem!
                        </p>
                    </div>
                </div>
            </section>
            {/* get in touch */}
            <section className="px-14 md:px-30 my-24">
                <div className="grid grid-cols-1 md:grid-cols-2 rounded-xl">
                    {/* content tex  */}
                    <div className="flex flex-col place-content-center place-items-center md:rounded-l-2xl bg-cyan-600">
                        <h1 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-sans
                        font-bold text-center my-5 ">
                            Let's Get In Touch
                        </h1>
                        <p className="text-md lg:text-lg my-5 font-semibold font-fans px-10 text-wrap text-center">
                            Have a project in mind or a question? Reach out — I usually respond within 12 hours.
                        </p>
                        <div className="flex py-8 md:py-0 gap-3">
                                <ContactModal/>
                            <button className="bg-black text-white font-sans flex gap-4 items-center
                            text-xs md:text-lg text-center px-3 md:px-8 py-1 md:py-2 rounded-full hover:bg-olive-800 ">
                                <SiWhatsapp size={20} className="text-cyan-400"/>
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
                            I'm a Frontend Website and Web Application Developer in Balkh, Afghanistan.
                            I build fast, secure, and modern websites and web applications for your company.
                        </p>

                        <div className="flex flex-wrap gap-4 mt-7">
                            <SiGit size={22} className="text-slate-400 hover:text-cyan-400 hover:scale-125 transition-all duration-300 cursor-pointer"/>
                            <SiGithub size={22} className="text-slate-400 hover:text-cyan-400 hover:scale-125 transition-all duration-300 cursor-pointer"/>
                            <FaLinkedinIn size={22} className="text-slate-400 hover:text-cyan-400 hover:scale-125 transition-all duration-300 cursor-pointer"/>
                            <SiFacebook size={22} className="text-slate-400 hover:text-cyan-400 hover:scale-125 transition-all duration-300 cursor-pointer"/>
                            <SiTiktok size={22} className="text-slate-400 hover:text-cyan-400 hover:scale-125 transition-all duration-300 cursor-pointer"/>
                            <SiYoutube size={22} className="text-slate-400 hover:text-cyan-400 hover:scale-125 transition-all duration-300 cursor-pointer"/>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                    <h3 className="font-bold text-lg text-white mb-5">
                        Quick Links
                    </h3>

                    <ul className="space-y-3 text-sm text-slate-400">
                        <li>
                        <Link to="/" className="group flex items-center gap-2 hover:text-cyan-400 hover:translate-x-1 transition-all duration-300">
                            Home
                            <ArrowUpRight size={16} className="text-cyan-400 opacity-0 group-hover:opacity-100 transition-all"/>
                        </Link>
                        </li>
                        <li>
                        <Link to="/Services" className="group flex items-center gap-2 hover:text-cyan-400 hover:translate-x-1 transition-all duration-300">
                            Services
                            <ArrowUpRight size={16} className="text-cyan-400 opacity-0 group-hover:opacity-100 transition-all"/>
                        </Link>
                        </li>
                        <li>
                        <Link to="/About" className="group flex items-center gap-2 hover:text-cyan-400 hover:translate-x-1 transition-all duration-300">
                            About
                            <ArrowUpRight size={16} className="text-cyan-400 opacity-0 group-hover:opacity-100 transition-all"/>
                        </Link>
                        </li>
                        <li>
                        <Link to="/Portfolio" className="group flex items-center gap-2 hover:text-cyan-400 hover:translate-x-1 transition-all duration-300">
                            Portfolio
                            <ArrowUpRight size={16} className="text-cyan-400 opacity-0 group-hover:opacity-100 transition-all"/>
                        </Link>
                        </li>
                        <li>
                        <Link to="/Products" className="group flex items-center gap-2 hover:text-cyan-400 hover:translate-x-1 transition-all duration-300">
                            Products
                            <ArrowUpRight size={16} className="text-cyan-400 opacity-0 group-hover:opacity-100 transition-all"/>
                        </Link>
                        </li>
                        <li>
                        <Link to="/Blog" className="group flex items-center gap-2 hover:text-cyan-400 hover:translate-x-1 transition-all duration-300">
                            Blog
                            <ArrowUpRight size={16} className="text-cyan-400 opacity-0 group-hover:opacity-100 transition-all"/>
                        </Link>
                        </li>
                    </ul>
                    </div>

                    {/* My Products */}
                    <div>
                    <h3 className="font-bold text-lg text-white mb-5">
                        My Products
                    </h3>

                    <ul className="space-y-3 text-sm text-slate-400">
                        <li>
                        <a href="http://localhost:5175" target="_blank" rel="noopener noreferrer"
                            className="group flex items-center gap-2 hover:text-cyan-400 transition-all">
                            EasyCount
                            <ArrowUpRight size={16} className="text-cyan-400 opacity-0 group-hover:opacity-100"/>
                        </a>
                        </li>

                        <li className="group flex items-center gap-2 hover:text-cyan-400 transition-all cursor-pointer">
                        MySelfPortfolio
                        <ArrowUpRight size={16} className="text-cyan-400 opacity-0 group-hover:opacity-100"/>
                        </li>

                        <li className="group flex items-center gap-2 hover:text-cyan-400 transition-all cursor-pointer">
                        Pharmacy System
                        <ArrowUpRight size={16} className="text-cyan-400 opacity-0 group-hover:opacity-100"/>
                        </li>
                    </ul>
                    </div>

                    {/* Contact */}
                    <div>
                    <h3 className="font-bold text-lg text-white mb-5">
                        Contact Me
                    </h3>

                    <ul className="space-y-4 text-sm text-slate-400">
                        <li className="flex items-center gap-3 group hover:text-cyan-400 transition-all">
                        <SiGmail size={21} className="text-cyan-400 shrink-0"/>
                        Contact@wakillysefatullah.com
                        </li>

                        <li className="flex items-center gap-3 group hover:text-cyan-400 transition-all">
                        <FaPhone size={20} className="text-cyan-400 shrink-0"/>
                        +93 784 620 462
                        </li>

                        <li className="flex items-center gap-3 group hover:text-cyan-400 transition-all">
                        <FaLocationArrow size={20} className="text-cyan-400 shrink-0"/>
                        Balkh, Afghanistan
                        </li>
                    </ul>
                    </div>

                </div>

                {/* Bottom Footer */}
                <div className="border-t border-cyan-400/20 mt-14 pt-6 flex flex-col md:flex-row justify-between items-center gap-5 text-xs md:text-sm text-slate-500">

                    <p className="flex items-center gap-1 flex-wrap justify-center">
                    Copyright <FaRegCopyright size={13}/>
                    2026 <span className="text-slate-300 font-medium">Sefatullah Wakilly.</span>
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


                {/* contact me  */}
                {/* <section  className="grid grid-cols-1 md:grid-cols-2 gap-5 p-3 sm:p-5 md:p-8 lg:p-10 mx-14 ">
                    <div >
                        <section id="contact" className="py-20">
                            <div className="max-w-2xl mx-auto">

                                <h2 className="text-3xl font-bold">
                                Let's Work Together
                                </h2>

                                <p className="text-gray-500 mt-3">
                                Feel free to contact me. I'd love to hear from you!
                                </p>
                                <form className="mt-8">
                                <label htmlFor="contact-email">
                                    Your Email
                                </label>
                                <input
                                    id="contact-email"
                                    type="email"
                                    placeholder="Enter your email address"
                                    className="w-full border rounded-lg p-3 mt-2"/>
                                </form>
                            </div>
                            </section>
                    </div>
                </section> */}
        </section>
    );
}

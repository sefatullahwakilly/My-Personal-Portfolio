import Footer from "./Footer.jsx";
import { Outlet } from "react-router-dom";
import Links from "../Component/Links";
import ResponsiveNavbar from "../Component/ResponsiveNavbar";

export default function Portfolio() {
  return(
    <>
      <ResponsiveNavbar/>
      <main className="w-full">
        <section>
            <div className="grid grid-cols-1 bg-gradient-to-r py-7 from-cyan-800 to-cyan-600 md:grid-cols-2 gap-5 h-auto md:h-[400px] mx-auto px-10 md:px-30">
            <div className="space-y-5 p-6">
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

                    <img src="images/FigmaDesign.png"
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
      {/* footer  */}
      <Footer/>
      </main>
    </>
  );
}

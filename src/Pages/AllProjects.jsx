

export default function AllProjects(){
    console.log("all rendered");
    return(
        <section className=" px-10 md:px-20 lg:px-30 mt-10 md:mt-14 ">
                {/* projects cords  */}
                <div className="mx-auto mb-10">
                    <div className="grid w-full grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 place-items-center">
                        <div className=" w-[360px] h-auto hover:border-t-4 duration-300 rounded-xl shadow-xl hover:shadow-2xl duration-300 hover:-translate-y-2.5 space-y-4 p-5 overflow-hidden">
                            <img src="/images/EasyCount.png"
                            className="w-full h-auto md:h-[200px] hover:scale-110 hover:rounded-2xl duration-500"
                            alt="" />
                            <h1 className="text-xl md:text-2xl font-bold font-sans">EasyCount</h1>
                            <p>
                                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                            </p>
                            <div className="flex-col gap-2 space-y-3.5">
                                <button className="px-4 py-1 hover:bg-black hover:text-white text-black rounded-xl font-semibold text-center">Visit</button>
                                <p className="px-4 py-1 bg-olive-200 rounded-xl font-semibold text-center">Type</p>
                            </div>
                        </div>
                        <div className=" w-[360px] h-auto hover:border-t-4 duration-300 rounded-xl shadow-xl hover:shadow-2xl duration-300 hover:-translate-y-2.5 space-y-4 p-5 overflow-hidden">
                            <img src="/images/webDesignAsProject.png"
                            className="w-full h-auto md:h-[200px] hover:scale-110 hover:rounded-2xl duration-500"
                            alt="" />
                            <h1 className="text-xl md:text-2xl font-bold font-sans">Design</h1>
                            <p>
                                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                            </p>
                            <div className="flex-col gap-2 space-y-3.5">
                                <button className="px-4 py-1 hover:bg-black hover:text-white text-black rounded-xl font-semibold text-center">Visit</button>
                                <p className="px-4 py-1 bg-olive-200 rounded-xl font-semibold text-center">Type</p>
                            </div>
                        </div>
                        <div className=" w-[360px] h-auto hover:border-t-4 duration-300 rounded-xl shadow-xl hover:shadow-2xl duration-300 hover:-translate-y-2.5 space-y-4 p-5 overflow-hidden">
                            <img src="/images/webDeveAsProject.png"
                            className="w-full h-auto md:h-[200px] hover:scale-110 hover:rounded-2xl duration-500"
                            alt="" />
                            <h1 className="text-xl md:text-2xl font-bold font-sans">Development</h1>
                            <p>
                                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                            </p>
                            <div className="flex-col gap-2 space-y-3.5">
                                <button className="px-4 py-1 hover:bg-black hover:text-white text-black rounded-xl font-semibold text-center">Visit</button>
                                <p className="px-4 py-1 bg-olive-200 rounded-xl font-semibold text-center">Type</p>
                            </div>
                        </div>
                        <div className=" w-[360px] h-auto hover:border-t-4 duration-300 rounded-xl shadow-xl hover:shadow-2xl duration-300 hover:-translate-y-2.5 space-y-4 p-5 overflow-hidden">
                            <img src="/images/myPortfolio.png"
                            className="w-full h-auto md:h-[200px] hover:scale-110 hover:rounded-2xl duration-500"
                            alt="" />
                            <h1 className="text-xl md:text-2xl font-bold font-sans">My Personal Portfolio</h1>
                            <p>
                                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                            </p>
                            <div className="flex-col gap-2 space-y-3.5">
                                <button className="px-4 py-1 hover:bg-black hover:text-white text-black rounded-xl font-semibold text-center">Visit</button>
                                <p className="px-4 py-1 bg-olive-200 rounded-xl font-semibold text-center">Type</p>
                            </div>
                        </div>
                        <div className=" w-[360px] h-auto hover:border-t-4 duration-300 rounded-xl shadow-xl hover:shadow-2xl duration-300 hover:-translate-y-2.5 space-y-4 p-5 overflow-hidden">
                            <img src="/images/EasyCount.png"
                            className="w-full h-auto md:h-[200px] hover:scale-110 hover:rounded-2xl duration-500"
                            alt="" />
                            <h1 className="text-xl md:text-2xl font-bold font-sans">EasyCount</h1>
                            <p>
                                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                                Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                            </p>
                            <div className="flex-col gap-2 space-y-3.5">
                                <button className="px-4 py-1 hover:bg-black hover:text-white text-black rounded-xl font-semibold text-center">Visit</button>
                                <p className="px-4 py-1 bg-olive-200 rounded-xl font-semibold text-center">Type</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mt-40">

                </div>
            </section>
    )
}
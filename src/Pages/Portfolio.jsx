import ResponsiveNavbar from "../Component/ResponsiveNavbar";

export default function Portfolio(){

    return(
        <>
            <section>
                <ResponsiveNavbar/>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 min-h-auto p-5 bg-linear-to-b from-cyan-50 to-cyan-200">
                    <div className="space-y-5 ">
                        <p className="px-5 py-1 text-sm md:text-md font-sans font-semibold bg-cyan-100
                        border-cyan-200 border-2 rounded-2xl inline">Projects</p>
                        <h1 className="text-2xl md:text-3xl lg:text-4xl font-sans font-bold ">Projects</h1>
                        <p>
                            Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                            suscipit. Provident eos ipsum, explicabo vitae optio voluptatem.
                        </p>
                    </div>
                    <div className="">
                        <img src="/images/present.jpg" alt="" />
                    </div>
                </div>
            </section>



        </>
    )
}
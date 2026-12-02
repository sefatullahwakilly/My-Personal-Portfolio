import ResponsiveNavbar from "../Component/ResponsiveNavbar";

export default function Blog(){

    return(
        <>
            <section>
                <ResponsiveNavbar/>
                <div className="w-full min-h-[300px] max-h-[500px] bg-cyan-100/45">
                    <h1 className="font-serif text-justify pl-2 sm:pl-4 pb-3 text-sm sm:text-base lg:text-lg">  I am a passionate Frontend Developer and Software Engineering student at Balkh University,
                         Afghanistan. I enjoy building modern, responsive, and user-friendly web interfaces using
                          HTML, CSS, JavaScript, React.js, and Tailwind CSS. I am continuously improving my skills,
                           working on practical projects, and exploring new technologies to grow as a professional
                            web developer. </h1>

                </div>
            </section>
        
        
        
        </>
    )
}
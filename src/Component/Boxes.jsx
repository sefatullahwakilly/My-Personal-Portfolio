
export default function Boxes({name, text}){

    return(
        <>
            <div className="w-30 md:w-40 h-20 md:h-23 mt-5 hover:bg-cyan-800 shadow-2xl my-3 md:my-6 hover:outline-2 hover:scale-105 duration-500
             hover:text-white p-3 rounded-xl bg-olive-100 place-content-center place-items-center">
                <h1 className="text-xl md:text-2xl font-bold">{name} </h1>
                <p className="text-lg md:text-lg text-nowrap">{text}</p>
            </div>
        </>
    )
}

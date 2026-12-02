
// import {  useState } from "react";

// export default function SecondPractice(){

//     const [isOpen, setIsOpen] = useState(false);

//     // const openFunction = (e)=>{
//     //     e.preventDefault();
//     //     setIsOpen()
//     // }
    
    
//     return(
//         <>
//             <div
//             onMouseEnter={()=> setIsOpen(true)}
//             onMouseLeave={()=> setIsOpen(false)}
//             className="w-60 h-70 p-10 mt-10 outline">
//                 <p className="text-3xl font-bold font-serif">States of door:</p>
//                 {/* <p>{isOpen}</p> */}
//                 <p>{isOpen ? "Opened" : "Closed"}</p>
//             </div>
        
        
        
//         </>
//     )
// }




import { useState } from "react";

                // first practical example

// export default function SecondPractice() {
//     const [isOpen, setIsOpen] = useState(false);

//     return (
//         <div
//             onMouseEnter={() => setIsOpen(true)}
//             onMouseLeave={() => setIsOpen(false)}
//             className="w-60 h-70 p-10 mt-10 outline"
//         >
//             <p className="text-3xl font-bold font-serif">
//                 State of door:
//             </p>

//             <p className="text-2xl font-bold">
//                 {isOpen ? "Opened" : "Closed"}
//             </p>
//         </div>
//     );
// }


                    // second practical example
                
export default function SecondPractice(){
    const [state, setState] = useState(false);

    return(
        <>
            <div
            onMouseEnter={()=> setState(true)}
            onMouseLeave={()=> setState(false)}
            
             className="w-80 h-80 border p-10 place-items-center place-content-center">
                <h1 className="text-4xl text-center font-bold font-serif">In the name of kind Allah</h1>
                <p>{state ? 
                (
                    <div className="bg-black text-white text-center font-bold font-serif text-5xl">
                        Welcome  Sefatullah
                    </div>
                )
                
                 : (
                    <div className="bg-yellow-600 text-white font-bold font-serif text-5xl">
                        Computer Science Student
                    </div>
                 )}</p>
            </div>
            <p>
                it also delights your eyes with a mixture of merchandise from tape recorders to cassettes, from shoes to television, 
                 and so on.
                 often, the merchants are more interesting than their merchandise. you can talk and joke with then, and you
                 can touch and taste their merchandise. but it is the ways of the bazaars that westerners find really fascinating
                 . for example in some western countries, customers never pick up or handle the goods which are on display
            </p>
        
        </>
    )
}
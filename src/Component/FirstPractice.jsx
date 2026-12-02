import { useState } from "react";

export default function FirstPractice(){
    const [item, setItem] = useState(1000);

    const addSell = (e)=>{
        e.preventDefault();
        setItem(item + 500);
    }
    const reset = (e)=>{
        e.preventDefault();
        setItem(item * 0 + 1000)
    }
    
    
    return(
        <>
            <section className="w-80 h-80 p-5 bg-olive-200 shadow-2xl place-items-center place-content-center">
                <div >
                    <h1 className="text-3xl font-bold font-serif text-center">TotalSales</h1>
                    <p className="font-bold">{item}</p>
                    <div>
                        <button onClick={addSell}
                        className="bg-black text-white font-bold px-8 py-2 rounded-lg mr-5">500$ add</button>
                        <button onClick={reset}
                        className="bg-black text-white font-bold px-8 py-2 rounded-lg">Reset</button>
                    </div>
                </div>
            </section>
        
        
        </>
    )
}
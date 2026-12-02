import Manager from "./Manager";
import Student from "./Student";

export default function Admin(){

    const myContents = [
        'ali',
        'ahmad',
        'safi',
        'safa'
    ];
    const myObj =[
        'ali',
        12312313,
        'mazar'
    ];

    const list = {
        
    }
    console.log(list);
    
    return(
        <section>
            <h1 className="text-2xl font-bold font-serif">In the name of kind Allah</h1>
            <Manager myContents={myContents} />
            <Student myContents={myContents}/>

        </section>
    );
}
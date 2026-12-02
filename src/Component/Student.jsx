
export default function Student({myContents}){

    return(
        <section>
            <ul>
                <h1 className="text-2xl font-bold font-serif">this is my student component</h1>
                {
                    myContents.map((items, index)=>(
                      <li key={index}>
                        {items}
                      </li>  
                    ))
                }
            </ul>
        </section>
    );
}
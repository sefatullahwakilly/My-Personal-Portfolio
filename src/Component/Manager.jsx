
export default function Manager({myContents}){

    return(
        <section>
            <ul>
                {
                myContents.map((item, index)=>{
                    return <li key={index}>
                        {item}
                    </li>
                })
            }
            </ul>
        </section>
    );
}



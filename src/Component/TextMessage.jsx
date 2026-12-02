import { FaceNeutral, FaceAngry, FaceSlightlyFrowning } from "lucide-react"
export default function TextMessage(){

    return(
        <>
            
            <textarea  className="outline rounded-lg mt-4 p-3 w-80 md:w-[500px] h-22 md:h-30 xl:w-[640px] "
            placeholder="Write your message to Sefatullah Wakilly">
                
            </textarea>
           <div className="flex gap-1">
                <FaceNeutral/>
                <FaceAngry/>
                <FaceSlightlyFrowning/>
                
           </div>
        
        </>
    )
}
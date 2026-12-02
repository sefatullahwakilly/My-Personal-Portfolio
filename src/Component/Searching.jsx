import { Search } from "lucide-react"
export default function Searching(){

    return(
        <section>
            <div className="pt-3 relative">
                <Search size={20} className="absolute ml-2 mt-3"/>
                <input type="search" placeholder="Search..."
                 className="border rounded-lg pl-8 py-2 w-80 md:w-90" 
                 />
            </div>
        </section>
    )
}
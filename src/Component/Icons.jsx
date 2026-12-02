import {User, EarthIcon, User2} from 'lucide-react';

export default function Icons(){

    return(
        <section>
            <div className='flex gap-3 pl-7'>
                <User className='size-3 md:size-5 outline outline-offset-2 rounded-full'/>
                <EarthIcon className=' size-3 md:size-5 rounded-full'/>
                <User2 className='size-3 md:size-5'/>
            </div>
        </section>
    )
}
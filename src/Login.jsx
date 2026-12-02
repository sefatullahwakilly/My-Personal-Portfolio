import { Galaxy } from "lucide-react"
import { useState } from "react"
import { useNavigate } from "react-router-dom";
export default function Login({setIsLoggedIn}){
        const navigate = useNavigate();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [repeatPassword, setRepeatPassword] = useState('');

const handleLogin = (e) => {
    e.preventDefault();

    // Check empty fields
    if (
        !name.trim() ||
        !email.trim() ||
        !password.trim() ||
        !repeatPassword.trim()
    ) {
        alert("Please fill all fields first.");
        return;
    }

    // Check whether passwords match
    if (password !== repeatPassword) {
        alert("Passwords do not match!");
        return;
    }

    // Update login state
    setIsLoggedIn(true);

    // Navigate to portfolio homepage
    navigate("/");
};



    return(
        <>
            <section className="place-items-center place-content-center mt-3">
                <div className="bg-olive-100 shadow-2xl w-[550px] h-auto rounded-lg">
                    <form className="pb-10" onSubmit={handleLogin}>
                        <h1 className="text-2xl md:text-3xl lg:text-4xl text-center
                        font-bold font-serif pt-5">Login</h1>
                        <p className="text-center font-serif text-lg">Welcome to your account!</p>
                        <div className="text-center mt-5 ">
                            <input type="text" placeholder="your name" 
                            className="border mt-4 focus-within:bg-olive-200 pl-2 w-[90%] h-12 rounded-lg"
                            value={name}
                            onChange={(e)=> setName(e.target.value)} />
                            <input type="email" placeholder="your email" 
                            className="border mt-4 focus-within:bg-olive-200 pl-2 w-[90%] h-12 rounded-lg" 
                            value={email}
                            onChange={(e)=> setEmail(e.target.value)} />
                            <input type="password" placeholder="your password"  
                            className="border mt-4 focus-within:bg-olive-200 pl-2 w-[90%] h-12 rounded-lg"
                            value={password}
                            onChange={(e)=> setPassword(e.target.value)} />
                            <input type="password" placeholder="repeat again"  
                            className="border mt-4 focus-within:bg-olive-200 pl-2 w-[90%] h-12 rounded-lg"
                            value={repeatPassword}
                            onChange={(e)=> setRepeatPassword(e.target.value)} />
                        </div>
                        <div className="ml-8 mt-3 flex gap-5 text-md">
                            <input type="checkbox"/>
                            <label>Remember Me</label>
                        </div>
                        <p className="text-center text-xl font-bold font-serif mt-5">_______Continue with ________</p>
                        <div className="flex place-content-center place-items-center mt-5 gap-5">
                            <Galaxy size={35}/>
                            <Galaxy size={35}/>
                            <Galaxy size={35}/>
                        </div>
                        <button className="bg-cyan-800 text-white text-lg font-bold font-serif px-12 py-2 rounded-md
                        mt-5 ml-50 mb-4"
                        type="submit">Login</button>
                        <p className="text-md font-serif text-center ">Do not have account? <button className="bg-olive-300 px-6 py-1 rounded-lg">SignUp</button></p>

                    </form>
                </div>
            </section>
        
        
        </>
    )
}
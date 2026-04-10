import "tailwindcss"
import { Link } from "react-router-dom"
import Navbar from "../molecules/Navbar";
import Button from "../atoms/Button";


function Login() {

    return(
        <>
            <Navbar />
            <div className="min-h-screen flex justify-center items-center">
                <form className="bg-white w-90 border-2 rounded-lg pt-0 p-1.5">

                    <h2 className="text-center pt-1 pb-1 w-full bg-red-200 mb-3">Sign up</h2>

                    <input type="email" 
                        placeholder="Email"
                        className="w-full mb-3 p-2 border-2 rounded"
                    />

                    <input type="password" 
                        placeholder="Password"
                        className="w-full mb-3 p-2 border-2 rounded"
                    />
                    
                    <span className="flex justify-center">
                        <Button text="Register"/>
                    </span>
                </form>
            </div>
        </>
    )
}

export default Login;
import "tailwindcss"
import { useState } from "react";
import Navbar from "../molecules/Navbar";
import Button from "../atoms/Button";
import Input from "../atoms/Input";

function Register() {

    const [name, setName] = useState<string>("");
    const [last_name, setLastName] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
            
        const user = ({
            name,
            last_name,
            email,
            password
        });

        localStorage.setItem("user", JSON.stringify(user));

        console.log("usuario guardado:", user)
    };

    return(

        <>
            <Navbar />
            <div className="min-h-screen flex justify-center items-center">
                <form className="bg-white w-90 border-2 rounded-lg pt-0 p-1.5">

                    <h2 className="text-center pt-1 pb-1 w-full bg-red-200 mb-3">Register</h2>

                    <Input type="text" 
                        placeholder="Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />

                    <input type="text" 
                        placeholder="Last Name"
                        value={last_name}
                        onChange={(e) => setLastName(e.target.value)}
                        className="w-full mb-3 p-2 border-2 rounded"
                    />

                    <input type="email" 
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full mb-3 p-2 border-2 rounded"
                    />

                    <input type="password" 
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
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

export default Register;
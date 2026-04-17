import "tailwindcss";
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

    if (!name || !last_name || !email || !password) {
      alert("Todos los campos son obligatorios"); 
      return
    }

    if (!name) {alert("Debes poner un nombre"); return}

    if (!last_name) {alert("Debes poner almenos un apellido"); return}

    if (!email) {alert("Debes poner un correo"); return}

    if (!email.includes("@")) {alert("Email invalido"); return}

    if (!password) {alert("Debes poner una contraseña"); return}

    if (password.length < 6) {alert("La contraseña debe tener almenos 6 caracteres"); return}

    const user = { name, last_name, email, password };

    localStorage.setItem("user", JSON.stringify(user));

    console.log("usuario guardado:", user);
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen flex justify-center items-center">
        <form
          onSubmit={handleSubmit}
          className="bg-white w-90 border-2 rounded-lg pt-0 p-1.5"
        >
          <h2 className="text-center pt-1 pb-1 w-full bg-red-200 mb-3">
            Register
          </h2>

          <Input
            type="text"
            placeholder="Name"
            value={name}
            onChange={setName}
          />

          <Input
            type="text"
            placeholder="Last Name"
            value={last_name}
            onChange={setLastName}
          />

          <Input
            type="email"
            placeholder="Email"
            value={email}
            onChange={setEmail}
          />

          <Input
            type="password"
            placeholder="Password"
            value={password}
            onChange={setPassword}
          />

          <span className="flex justify-center">
            <Button text="Register" />
          </span>
        </form>
      </div>
    </>
  );
}

export default Register;
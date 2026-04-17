import "tailwindcss";
import Navbar from "../molecules/Navbar";
import Button from "../atoms/Button";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();


  }
function Login() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen flex justify-center items-center">
        <form onSubmit={handleSubmit} className="bg-white w-90 border-2 rounded-lg pt-0 p-1.5">
          <h2 className="text-center pt-1 pb-1 w-full bg-red-200 mb-3">
            Sign up
          </h2>

          <input
            type="email"
            placeholder="Email"
            className="w-full mb-3 p-2 border-2 rounded"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full mb-3 p-2 border-2 rounded"
          />

          <span className="flex justify-center">
            <Button route="/home" text="Login" />
          </span>
        </form>
      </div>
    </>
  );
}

export default Login;
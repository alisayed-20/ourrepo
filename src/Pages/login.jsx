import { useState } from "react";
 
import useAuth from "../context/useauth";
export default function Login() {
  const [username, setusername] = useState("");
  const [password, setpassword] = useState("");
  const [error, seterror] = useState("");
  const [isloading,setisloading] = useState(false)

const { loggeduser, setloggeduser } = useAuth()

function Logout(){

  localStorage.removeItem("userdata")
  setusername("")
  setpassword("")
  seterror("")
  setloggeduser(null)
}



  function handlesubmit(e) {
    e.preventDefault();
    seterror("");

    if (password.trim() === "" || username.trim() === "") {
      seterror("username & password canot be empty");
      return;
    }
    setisloading(true)
     
fetch("https://dummyjson.com/user/login", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ username, password }),
})
  .then(async (res) => {
    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Login failed");
    }

    return data;
  })
  .then((data) => {
    const user = {
      id: data.id,
      firstname: data.firstName,
    };

    localStorage.setItem("userdata", JSON.stringify(user));
    setloggeduser(user);
  })
  .catch((err) => {
    seterror(err.message);
  })
  .finally(() => setisloading(false));

  }


 if(loggeduser){
  return(<>
  <p className="text-[#3D3929]">welcome {loggeduser.firstname}</p>
<button
  className="px-6 py-2.5 bg-red-500 text-white font-semibold rounded-xl shadow-md shadow-red-500/20 hover:bg-red-600 hover:shadow-lg active:scale-95 transition-all duration-200"
  onClick={Logout}
>
  Logout
</button>
  </>)
 }
  return (
    <div className="min-h-screen flex items-center justify-center  px-4">
      <div className="w-full max-w-md bg-[#FBFAF6] border border-[#E8E6DC] p-8 sm:p-10 rounded-2xl shadow-xl shadow-[#C15F3C]/10">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#3D3929]">Welcome Back</h1>

          <p className="text-[#6B6858] mt-2 text-sm">
            Please enter your details to sign in
          </p>
        </div>

        <form onSubmit={handlesubmit}>
          <div className="mb-5">
            <label
              htmlFor="username"
              className="block text-sm font-semibold text-[#3D3929] mb-2"
            >
              Username
            </label>

            <input
              type="text"
              id="username"
              placeholder="Enter your username"
              autoComplete="username"
              value={username}
              onChange={(event) => setusername(event.currentTarget.value)}
              className="w-full px-4 py-3 rounded-xl border border-[#D8D5C7] bg-white text-[#3D3929] outline-none transition focus:border-[#D97757] focus:ring-4 focus:ring-[#D97757]/20 placeholder:text-[#A8A595]"
            />
          </div>

          <div className="mb-6">
            <label
              htmlFor="password"
              className="block text-sm font-semibold text-[#3D3929] mb-2"
            >
              Password
            </label>

            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setpassword(event.currentTarget.value)}
              className="w-full px-4 py-3 rounded-xl border border-[#D8D5C7] bg-white text-[#3D3929] outline-none transition focus:border-[#D97757] focus:ring-4 focus:ring-[#D97757]/20 placeholder:text-[#A8A595]"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#D97757] text-white font-semibold hover:bg-[#C15F3C] active:scale-[0.98] transition duration-200 shadow-lg shadow-[#D97757]/30 disabled:opacity-60 disabled:cursor-not-allowed"
            disabled ={isloading}
          >
            
           {isloading ? "Trying To Login ..." : "Login"}
          </button>

          {error && (
            <p className="mt-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3 text-center">
              {error}
            </p>
          )}
        </form>

        <p className="text-center text-sm text-[#6B6858] mt-7">
          Don't have an account?
          <a
            href="#"
            className="text-[#C15F3C] font-semibold ml-1 hover:underline"
          >
            Sign up
          </a>

        </p>
      </div>
    </div>
  );
}
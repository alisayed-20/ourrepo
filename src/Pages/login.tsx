import { useState } from "react";

export default function Login() {
  const [username, setusername] = useState("");
  const [password, setpassword] = useState("");
  const [error, seterror] = useState("");
  const [isloading,setisloading] = useState(false)
const [loggeduser, setloggeduser] = useState<LoggedUser | null>(null);

  type LoggedUser = {
  firstName: string;
};

  function handlesubmit(e: React.FormEvent<HTMLFormElement>) {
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
      body: JSON.stringify({username: "emilys",password: "emilyspass",}),
    })
      .then((res) => res.json())
      .then((data)=> setloggeduser(data))
      .finally(()=>setisloading(false));
  }
 if(loggeduser){
  return(<>
  <p>welcome {loggeduser.firstName}</p>
  </>)
 }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-slate-100 px-4">
      <div className="w-full max-w-md bg-white p-8 sm:p-10 rounded-2xl shadow-xl shadow-blue-900/5">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-800">Welcome Back</h1>

          <p className="text-slate-500 mt-2 text-sm">
            Please enter your details to sign in
          </p>
        </div>

        <form onSubmit={handlesubmit}>
          <div className="mb-5">
            <label
              htmlFor="username"
              className="block text-sm font-semibold text-slate-700 mb-2"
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
              className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 placeholder:text-slate-400"
            />
          </div>

          <div className="mb-6">
            <label
              htmlFor="password"
              className="block text-sm font-semibold text-slate-700 mb-2"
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
              className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 placeholder:text-slate-400"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 active:scale-[0.98] transition duration-200 shadow-lg shadow-blue-600/20"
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

        <p className="text-center text-sm text-slate-500 mt-7">
          Don't have an account?
          <a
            href="#"
            className="text-blue-600 font-semibold ml-1 hover:underline"
          >
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
}

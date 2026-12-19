import { useState } from "react";
import Authcontext from "./auth";

export default function AuthProvider({ children }) {
  const [loggeduser, setloggeduser] = useState(() => {
    const savedUser = localStorage.getItem("userdata");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  return (
      <Authcontext.Provider
        value={{ loggeduser, setloggeduser }}
      >
        {children}
      </Authcontext.Provider>
  );
}

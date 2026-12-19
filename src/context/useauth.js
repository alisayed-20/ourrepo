import { useContext } from "react";
import Authcontext from "./auth";
function useAuth(){

    return useContext(Authcontext);

}
export default useAuth
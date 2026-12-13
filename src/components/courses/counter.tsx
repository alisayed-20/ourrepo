import { useState } from "react"
export default function counter() {
    const[count,setcount]=useState(0);
    const[isvisible,setisvisible]=useState(true);


    return(
        <>

      {isvisible && <h1>{count}</h1>}

     < button 
     disabled={count>=12}
     onClick={()=>setcount(count+1)} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
        Increment
      </button>


         < button
         disabled={count===0}
         onClick={()=>setcount(count-1)} className="bg-red-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
        Decrement

      
      </button>

     < button
      disabled={count===0}
      onClick={()=>setcount(0)} className="bg-red-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
        reset
      </button>


      

      <button onClick={()=>setisvisible(!isvisible)}>{isvisible?"hide":"show"}</button>
  
      
        </>
    )
}
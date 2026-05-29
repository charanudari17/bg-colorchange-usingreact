import { useState } from "react"
function App() {
  const [ color,setcolor]=useState("pink")
  return (
    
<div className="w-full h-screen justify-center duration-150" style={{backgroundColor:color||"orangered"}}>
<div className="fixed flex flex-wrap justify-center bottom-32 inset-x-0 px-2 " >
  <div className="flex flex-wrap justify-center gap-3 shadow-lg px-3 py-2 bg-white  rounded-2xl">  colors:
    <button
     onClick={()=>setcolor("red")}
      className=" outline-none  rounded-xl px-2 text-white" style={{ backgroundColor:"red"}}>red
    </button>

    <button 
     onClick={()=>setcolor("blue")}
      className=" outline-none  rounded-xl  px-2 text-white"style={{ backgroundColor:"blue"}}>blue
    </button>
    <button 
     onClick={()=>setcolor("black")}
    className=" outline-none  rounded-xl  px-2 text-white  "style={{ backgroundColor:"black"}}>black
    </button>
     <button
     onClick={()=>setcolor("orange")}
      className=" outline-none  rounded-xl px-2 text-white" style={{ backgroundColor:"orange"}}>🍊(orange)
    </button>

    <button 
     onClick={()=>setcolor("green")}
      className=" outline-none  rounded-xl  px-2 text-white"style={{ backgroundColor:"green"}}>green
    </button>
    <button 
     onClick={()=>setcolor("gray")}
    className=" outline-none  rounded-xl  px-2 text-white  "style={{ backgroundColor:"gray"}}>gray
    </button>
    </div>
    
    

</div>
</div> 
    
  ) 
}

export default App
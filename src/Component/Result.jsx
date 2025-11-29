import React, { useContext } from 'react'
import { Supply } from './Context'

const Result = ({count}) => {
    let{result,setresult}=useContext(Supply)
    console.log(result);
    let Correct=result.filter((val,ind)=>{
        return val=="Correct"
    })

    function hello() {
        setresult([])
        
    }
    
  return (
 <div className="min-h-screen w-full bg-amber-400 flex flex-col justify-center items-center px-4">

  {/* Correct */}
  <div className="flex items-center justify-center gap-2 mb-4">
    <p className="text-xl md:text-3xl font-bold">Correct</p>
    <p className="text-xl md:text-3xl font-bold">{Correct.length}</p>
  </div>

  {/* Wrong */}
  <div className="flex items-center justify-center gap-2 mb-4">
    <p className="text-xl md:text-3xl font-bold">Skip</p>
    <p className="text-xl md:text-3xl font-bold">{result.length - Correct.length}</p>
  </div>

  {/* Play Button */}
  <button
    onClick={() => {
      count(0);
      hello();
    }}
    className="text-sm md:text-base bg-black text-white font-semibold px-6 py-2 rounded-md mt-10 hover:scale-95 transition"
  >
    Play Now
  </button>

</div>

  )
}

export default Result

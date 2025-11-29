import React, { createContext, useState } from 'react'

export let Supply=createContext(null)
export const Context = ({children}) => {
    let[tog,settog]=useState(false)
    let[result,setresult]=useState([])
   
    console.log("result");
    console.log(result);
    
    
  return (
<Supply.Provider value={{tog,settog,result,setresult}}>
{children}
</Supply.Provider>
  )
}

 

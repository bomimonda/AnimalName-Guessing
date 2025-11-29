import { useContext, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Loading from './Component/Loading'
import Card from './Component/Card'
import { Supply } from './Component/Context'
import { Context } from './Component/Context'
import Result from './Component/Result'

function App() {
 let{tog,settog}=useContext(Supply)
console.log(tog);

  return (
    <>
 {tog==true?<Card/>:<Loading/>}
 {/* <Result/> */}

  
    

    </>
  )
}

export default App

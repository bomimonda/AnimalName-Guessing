import React, { useEffect, useMemo, useRef, useState,useContext } from "react";
import { Supply } from "./Context";


const Loading = () => {
  let [loading, setloading] = useState(0);
  let [range, setrange] = useState([]);
  let{tog,settog}=useContext(Supply)
 
  useEffect(() => {
      
    let range1 = [];
    localStorage.setItem("empetyfield",JSON.stringify(range1))
    for (let i = 0; i < 2; i++) {
      range1[i] = Math.floor(Math.random() * 100);
    }
    range1 = range1.toSorted((a, b) => a - b);
    console.log(range1);
    setrange(range1);
    return () => {};
  }, []);

  useEffect(() => {
        

    if (range.length == 2) {
      let id = setInterval(() => {
        setloading((pre) => {
          if (pre < range[0]) {
            return pre + 1;
          } else if (pre <= range[1]) {
            return pre + 1;
          } else if (pre < 100) {
            return pre + 1;
          } else {
            return pre;
          }
        });
      }, 100);

      return () => {
        clearInterval(id);
      };
    }
  }, [range]);


  return (
    <div className="h-[100vh] w-full relative overflow-hidden">
 
      <img
        src="wp4604156.jpg"
        className="absolute top-0 left-0 w-full h-full object-cover blur-lg scale-110"
      />

      <img
        src="wp4604156.jpg"
        className="relative z-10 w-full h-full object-contain"
      />

     {
        loading!==100?(
             <div
        className="one h-[30px] rounded-[15px] text-center overflow-hidden Transform1 absolute z-20 
                top-[70%] left-[50%] 
                w-[80%] sm:w-[55%] lg:w-[35%] 
                bg-black"
      >
        <div
          style={{ width: `${loading}%` }}
          className={`fillbar h-[40px]  bg-blue-600`}
        ></div>
        <p className="absolute inset-0 flex items-center justify-center text-white font-bold">
          {loading}%
        </p>
      </div>
        ):(
            <button  onClick={()=>{
                settog(!tog)
            }} className="text-white  Transform1  text-[14px] px-[25px] cursor-pointer py-[7px] hover:scale-90 rounded-[5px] absolute top-[70%] left-[50%] z-50 bg-black">Play Now</button>
        )
     }
    </div>
  );
};

export default Loading;

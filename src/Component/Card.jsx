import React, { useState, useEffect, useContext } from "react";
import { Data } from "./Data";
import { useRef } from "react";
import { Supply } from "./Context";
import Result from "./Result";
import { FaUndo } from "react-icons/fa";

const Card = () => {
  let { result, setresult } = useContext(Supply);
  let [count, setcount] = useState(null);
  let [letter, setletter] = useState([]);
  let [History, setHistory] = useState([]);
  let [Toggel, setToggel] = useState(false);
  let [activeclass, setactiveclass] = useState("");
  let[img,setimg]=useState("")
  let inputfield = useRef([]);

  let Correct = new Audio("/game-bonus-144751.mp3");
  let Wrong = new Audio("/failed-295059.mp3");
  // ya useeffect ya  kerta ha ka  a text ma empety field create kerta ha
  useEffect(() => {
    if (count !== null && count <= Data.length - 1) {
      let a = Data[count].name.split("").map((val, ind) => {
        return { value: val, color: " text-white" };
      });

      for (let i = 0; i < a.length; i++) {
        a[Math.floor(Math.random() * a.length)] = {
          value: "-",
          color: "text-blue-600",
        };
      }
      setimg(Data[count].image)
      setletter(a);
    }

    return () => {};
  }, [count]);

  // ya  function user ka  text change kerta ha   if number na  ho to
  function ChangeText(a, b) {
    let d = a.replace("-", "");
    let r = !isNaN(Number(d));

    if (r === false) {
      if (b !== 0) {
        let c = [...letter];
        c[b] = { value: d.toLowerCase(), color: "text-blue-600" };
        setHistory((pre) => {
          return [...pre, b];
        });
        setletter(c);
      } else {
        let c = [...letter];
        c[b] = { value: d.toUpperCase(), color: "text-blue-600" };
        setHistory((pre) => {
          return [...pre, b];
        });

        setletter(c);
      }
    }
  }
  // is use effect ka kam ya ha ka jab user na data fill ker lia ha  ya correct or wrong ko check kerta ha
  useEffect(() => {
    let filt = letter
      .map((val, ind) => {
        return val.value == "-" ? ind : null;
      })
      .filter((val1, ind1) => {
        return val1 !== null;
      });

    if (filt.length > 0) {
      inputfield.current[filt[0]].focus();
    } else if (filt.length == 0 && count !== null && count <= Data.length - 1) {
      setTimeout(() => {
        let toi = letter
          .map((val, ind) => {
            return val.value;
          })
          .join("");
        console.log(toi);

        if (Data[count].name == toi) {
          Correct.play();
          let d = [...result];
          d[count] = "Correct";

          setresult(d);
          setToggel(1);
        } else {
          Wrong.play();
         
          setactiveclass("shake-horizontal");
          
          setTimeout(() => {
            setactiveclass("");
          }, 1000);
          setToggel(2);
        }
      }, 0);
    } else {
      if (result.length == 0) {
        setcount(0);
      }
    }

    return () => {};
  }, [letter]);

  // ya function tab use ho ga jub user koi  galat letter write kerdia ha or wo change kerna chata ha uas
  function Backspace() {
    console.log(History);
    let a = History[History.length - 1];
    let b = [...letter];
    b[a] = { value: "-", color: "text-blue-600" };
    setletter(b);
    let d = [...History];
    d.pop();
    setHistory(d);
    setToggel(false);
  }

  // jab user wrong answer daga to retry ka lia ya function run hoga
  function Retry() {
    let a = [...letter];
    for (let j = 0; j < History.length; j++) {
      a[History[j]] = { value: "-", color: "text-blue-600" };
    }
    setletter(a);
    setHistory([]);
    setToggel(0);
  }

  function Skip() {
console.log("Skipp");
   let d = [...result];
          d[count]="Skip";
          console.log(d);
          setHistory([])
          setcount(count+1)
          setresult(d)
          setToggel(false)
          

    
  }
return (
  <div className="min-h-screen w-full bg-black flex flex-col">

    {/* TOP BAR */}
    {count <= Data.length - 1 && (
      <div className="flex px-4 md:px-10 py-4 justify-between items-center bg-black">
        <p className="text-white text-3xl md:text-5xl font-bold">{count + 1}</p>

        <div onClick={Backspace} className="relative cursor-pointer">
          <p className="text-white bg-red-700 text-center absolute -top-2 -right-2 h-6 w-6 flex items-center justify-center text-sm rounded-full">
            {History.length}
          </p>
          <button className="bg-gray-700 px-4 py-2 rounded-md">
            <FaUndo className="text-white text-xl" />
          </button>
        </div>
      </div>
    )}

    {/* IMAGE SECTION */}
    {count <= Data.length - 1 && (
      <div className=" mt-[50px]  mb-[40px] sm:mt-[0px] flex justify-center items-center py-[0px]">
        <img
          src={img !== "" ? img : ""}
          className=" box11   h-[300px] w-[300px] sm:h-[400px] sm:w-[400px] object-contain"
        />
      </div>
    )}

    {/* INPUT LETTERS */}
    <div className="flex flex-col justify-center items-center">
      <div
        className={`flex flex-wrap justify-center gap-3 md:gap-6  ${
          activeclass !== "" ? activeclass : ""
        }`}
      >
        {letter.length > 0 && count <= Data.length - 1 ? (
          letter.map((val, ind) => (
            <div key={ind}>
              {val.value === "-" ? (
                <input
                  onChange={(e) => ChangeText(e.target.value, ind)}
                  ref={(el) => (inputfield.current[ind] = el)}
                  type="text"
                  className={`text-3xl md:text-4xl ${val.color} border-b-4 text-center w-[45px] md:w-[55px] font-bold bg-transparent focus:outline-none`}
                  value={val.value}
                />
              ) : (
                <input
                  readOnly
                  type="text"
                  className={`text-3xl md:text-4xl ${val.color} border-b-4 text-center w-[45px] md:w-[55px] font-bold bg-transparent focus:outline-none`}
                  value={val.value}
                />
              )}
            </div>
          ))
        ) : (
          ""
          // <div className="w-full h-screen bg-red-600">
          //   <Result count={setcount} />
          // </div>
        )}
      </div>

       <div className={`${   letter.length > 0 && count <= Data.length - 1?"":"w-full h-screen"} `}>
        {
           letter.length > 0 && count <= Data.length - 1?"":(
<Result count={setcount} />
        )
        }
           
         </div>

      
      

      {/* NEXT / TRY AGAIN */}
      {Toggel === 1 || Toggel === 2 ? (
        <div className="h-[80px] mt-[30px] flex justify-center items-center">
          {Toggel === 1 ? (
            <button
              className="text-white text-sm md:text-base px-6 py-2 rounded-md bg-black border border-white hover:scale-95 transition"
              onClick={() => {
                setcount(count + 1);
                setToggel(false);
                setHistory([]);
              }}
            >
              Next Level
            </button>
          ) : (
          <div className="moi flex gap-x-[70px]">
              <button
              className="text-white text-sm md:text-base px-6 py-2 rounded-md bg-black border border-white hover:scale-95 transition"
              onClick={Retry}
            >
              Try Again
            </button>
                          <button
              className="text-white text-sm md:text-base px-6 py-2 rounded-md bg-black border border-white hover:scale-95 transition"
              onClick={Skip}
            >
              Skip
            </button>
          </div>
          )}
        </div>
      ) : null}
    </div>
  </div>
);
};

export default Card;

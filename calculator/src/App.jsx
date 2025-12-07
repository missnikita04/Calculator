import React, { useState } from 'react'

function App() {
  const [display, setdisplay]=useState("");

  const handleClick=(value)=>{
    setdisplay(display+value);
  }

 const cleardisplay=()=>{
  setdisplay("");
 }
 const Calculate=()=>{
  try{
    setdisplay(eval(display));
  }catch{
    setdisplay("error")
  }

 }






 

  return (
  <>
  <div className="container">
   
   <div className="calc">
        <div>
      <h1 >Calculator</h1>
      </div>

    <div className='calc-conatiner '>
      <div className="calc-item-1" >{display || 0}</div>
      <div className="calc-item" onClick={()=>handleClick("1")}>1</div>
      <div className="calc-item" onClick={()=>handleClick("2")}>2</div>
      <div className="calc-item" onClick={()=>handleClick("3")}>3</div>
      <div className="calc-item" onClick={()=>handleClick("4")}>4</div>
      <div className="calc-item" onClick={()=>handleClick("5")}>5</div>
      <div className="calc-item" onClick={()=>handleClick("6")}>6</div>
      <div className="calc-item" onClick={()=>handleClick("7")}>7</div>
      <div className="calc-item" onClick={()=>handleClick("8")}>8</div>
      <div className="calc-item" onClick={()=>handleClick("9")}>9</div>
      <div className="calc-item" onClick={()=>handleClick("0")}>0</div>
      <div className="calc-item" onClick={cleardisplay}>Clear</div>
      <div className="calc-item" onClick={Calculate}>=</div>
      <div className="calc-item" onClick={()=>handleClick("/")}>/</div>
      <div className="calc-item" onClick={()=>handleClick("*")}>*</div>
      <div className="calc-item" onClick={()=>handleClick("+")}>+</div>
      <div className="calc-item" onClick={()=>handleClick("-")}>-</div>
    </div>

   </div>
  </div>
  </>
  )
}

export default App

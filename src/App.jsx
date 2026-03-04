import { useState } from 'react'
import './App.css'

function App() {
  const [input, setinput] = useState('')

  const handleclick = (value) =>{
    setinput(input + value)
  }
  const calculate = () =>{
    setinput(eval(input));
  }
  const clearAll = () =>{
    setinput("")
  }
  const SingleClear = () =>{
    setinput(input.slice(0, -1))
  }
  

  return (
    <div>
      <h1>Calculator</h1>
      <input type='text' value={input} readOnly/>
      <div>
        <button onClick={()=> handleclick("%")}>%</button>
        <button onClick={()=> handleclick("0")}>0</button>
        <button onClick={()=> handleclick(".")}>.</button>
        <button onClick={calculate}>=</button>
      </div>
      <div>
        <button onClick={()=> handleclick("1")}>1</button>
        <button onClick={()=> handleclick("2")}>2</button>
        <button onClick={()=> handleclick("3")}>3</button>
        <button onClick={()=> handleclick("+")}>+</button>
      </div>
      <div>
        <button onClick={()=> handleclick("4")}>4</button>
        <button onClick={()=> handleclick("5")}>5</button>
        <button onClick={()=> handleclick("6")}>6</button>
        <button onClick={()=> handleclick("-")}>-</button>
      </div>
      <div>
        <button onClick={()=> handleclick("7")}>7</button>
        <button onClick={()=> handleclick("8")}>8</button>
        <button onClick={()=> handleclick("9")}>9</button>
        <button onClick={()=> handleclick("*")}>*</button>
      </div>
      <div>
        <button onClick={()=> handleclick("%")}>%</button>
        <button onClick={clearAll}>AC</button>
        <button onClick={SingleClear}>C</button>
        
      </div>
    </div>
  
  );
}

export default App

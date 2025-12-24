import './App.css';
import {setNumber} from "./utils/setNumber.ts";
import {useState} from "react";

function App() {
  const [firstNumber, setFirstNumber] = useState<string>("0");
  const [secondNumber, setSecondNumber] = useState<string>("0");

  const funcSum = (firstNumber: string, secondNumber: string): number => {
    return Number(firstNumber) + Number(secondNumber);
  }

  return (
    <>
      <p className="message">Vamos a hacer numeros!</p>
      <div className="mainContainer">
        <h1>Hi, Ángela</h1>
        <div className="numberBoxDiv">
          <input className="numberBox" value={firstNumber} onChange={(e) => setFirstNumber(setNumber(e.target.value))}/>
          <p className="mas">+</p>
          <input className="numberBox" value={secondNumber} onChange={(e) => setSecondNumber(setNumber(e.target.value))}/>
        </div>
        <div className="result">{funcSum(firstNumber, secondNumber)}</div>
      </div>
    </>
  )
}

export default App

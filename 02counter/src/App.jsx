import { useState } from 'react' // hooks aata hai jase yhan useState hooks hai
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {

 let [counter, setCounter] =  useState(15) // one of hooks useState is

  // let counter = 5

  const addValue  = () =>{
      // console.log("clicked",  counter)
    //  counter = counter + 1 ;
    // if(counter < 20)
    setCounter( prevCounter => prevCounter +1)
    setCounter(prevCounter => prevCounter +1)
    setCounter(counter + 1)
    setCounter(counter+1)
    // batch me bhejta , fibre to dekhat same kaaam isliye ek baar hi increase karta h
     //soln in first setCounter
  }

  const removeValue = () =>{
    console.log("clicked", counter)
    if(counter > 0)
    setCounter(counter-1)
  }
 

  return (
    <>
       <h1>Chai aur react</h1>
       <h2>Counter value: {counter}</h2>

       <button
       onClick = {addValue}
       >Add value {counter} </button>
       <br />
       <button
       onClick={removeValue}
       >remove value {counter} </button>
       <p>footer: {counter} </p>
    </>
  )
}

export default App

 /**
 * ⚡ useState Hook (Short Note) ⚡
 * 
 * 🤔 Kyu use kare? 
 *    Normal JS variables badalne par React screen refresh nahi karta. 
 *    Screen par turant naya data dikhane ke liye useState chahiye.
 * 
 * 🛠️ Syntax: const [data, setData] = useState(initialValue);
 *    - data: Variable ka naam (Abhi ki value).
 *    - setData: Special function (Value badalne ke liye).
 *    - initialValue: Shuruati value (0, "", true, etc.).
 * 
 * 🔄 Rule: Variable ko direct change mat karo (data = 5 ❌). 
 *          Hamesha function use karo (setData(5) ✅).
 */


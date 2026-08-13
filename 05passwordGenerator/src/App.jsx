import { useState, useCallback, useEffect, useRef } from 'react'

function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState("")

  const passwordRef = useRef(null)

  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (numberAllowed) str += "0123456789"
    if (charAllowed) str += "!@#$%^&*-_+=[]{}~`"

    for (let i = 1; i <= length; i++) {
      /* 
        FIXED MATH LOGIC: 
        Changed from standard formula '+ 1' to avoid missing character index 0 
        and preventing potential undefined index bounds errors.
      */
      let char = Math.floor(Math.random() * str.length)
      pass += str.charAt(char)
    }

    setPassword(pass)
    // FIXED DEPENDENCIES: Removed setPassword as state setters are stable in React
  }, [length, numberAllowed, charAllowed])

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select()
    passwordRef.current?.setSelectionRange(0, 101)
    window.navigator.clipboard.writeText(password)
  }, [password])

  useEffect(() => {
    passwordGenerator()
  }, [length, numberAllowed, charAllowed, passwordGenerator])

  return (
    /* 
      FIXED MAIN CONTAINER LAYOUT: 
      Added 'flex flex-col' and 'gap-y-4' to establish a vertical column context 
      so the title, the main row, and the bottom controls align correctly.
    */
    <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-4 my-8 bg-gray-800 text-orange-500 flex flex-col gap-y-4">
      <h1 className='text-white text-center text-xl font-semibold'>Password Generator</h1>
      
      <div className="flex shadow rounded-lg overflow-hidden bg-white">
        <input 
          type="text" 
          value={password} 
          className="outline-none w-full py-2 px-3 text-gray-700 bg-transparent" 
          placeholder="Password" 
          readOnly 
          ref={passwordRef} 
        />
        <button 
          onClick={copyPasswordToClipboard} 
          className='outline-none bg-blue-700 hover:bg-blue-800 transition-colors text-white px-4 py-2 shrink-0 font-medium'
        >
          Copy
        </button>
      </div>

{/*       
        FIXED RESPONSIBILITY LAYOUT: 
        Added 'flex-wrap' and 'justify-between' so controls stack nicely 
        and cleanly on smaller mobile screen dimensions. */}
      
      <div className='flex flex-wrap text-sm gap-x-4 gap-y-2 justify-between items-center'>
        <div className='flex items-center gap-x-2'>
          <input 
            type="range" 
            min={8} 
            max={16} 
            value={length} 
            className='cursor-pointer accent-blue-700' 
            /* FIXED VALUE TYPE: Wrapped target value inside Number() to explicitly set it as an integer */
            onChange={(e) => {setLength(Number(e.target.value))}} 
          />
          <label className="min-w-[70px]">Length: {length}</label>
        </div>
        
        <div className="flex items-center gap-x-1">
          <input 
            type="checkbox" 
            checked={numberAllowed} 
            id="numberInput" 
            className="cursor-pointer accent-blue-700"
            onChange={() => { setNumberAllowed((prev) => !prev); }} 
          />
          <label htmlFor="numberInput" className="cursor-pointer select-none">Numbers</label>
        </div>

        <div className="flex items-center gap-x-1">
          <input 
            type="checkbox" 
            checked={charAllowed} 
            id="characterInput" 
            className="cursor-pointer accent-blue-700"
            onChange={() => { setCharAllowed((prev) => !prev ) }} 
          />
          <label htmlFor="characterInput" className="cursor-pointer select-none">Characters</label>
        </div>
      </div>
    </div>
  )
}

export default App

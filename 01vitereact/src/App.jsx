 

import Chai from "./Chai"

function App() {
 
  const username = "chai or code" // {} ye variable treat ho rha h

  return (
   <> <Chai/>
   <h1>Chai hai na {username}</h1></> // ek hi element ko export kr skte hai
  )
}

export default App

/**
 * =======================================================
 * INTERVIEW RULE: JSX Single Parent Return (React Fragment)
 * =======================================================
 * 
 * 1. THE RULE:
 *    - JSX function hamesha ek single parent element hi return kar sakta hai.
 *    - Do ya do se zyada adjacent (saath-saath) HTML elements bina parent ke allowed nahi hain.
 * 
 * 2. THE REASON (Under the Hood):
 *    - JavaScript me koi bhi function ek baar me sirf EK hi object return kar sakta hai.
 *    - JSX background me `React.createElement()` (JS Object) banata hai, isliye single wrapper zaroori hai.
 * 
 * 3. THE SOLUTION (Fragments):
 *    - Agar extra `<div>` lagayenge to HTML DOM me faltu nodes badh jayenge.
 *    - Solution: Empty tags `<> ... </>` use karein (Ise "React Fragment" kehte hain).
 *    - Yeh HTML DOM me koi extra space/element add nahi karta.
 * 
 * 4. CODE EXAMPLES:
 * 
 *    ❌ WRONG (Vite compilation error dega):
 *    return (
 *       <h1>Hello</h1>
 *       <p>Welcome to 5th Sem</p>
 *    );
 * 
 *    ✅ RIGHT (Using React Fragment):
 *    return (
 *       <>
 *          <h1>Hello</h1>
 *          <p>Welcome to 5th Sem</p>
 *       </>
 *    );
 */


 
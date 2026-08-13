import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import React from 'react'; // 👈 Yeh line likhna zaroori hai!, for React.createElement import ke liye
import App from './App.jsx'

function MyApp(){
    return(
        <div>
            <h1>Custom App !</h1>
        </div>
    )
}

// const reactElement = {
//     type: 'a',
//     props : {
//         href : 'https://google.com',
//         target : '_blank'
//     },
//     children : 'Click me to visit google'
// }

const anotherElement = (
    <a href="https://google.com" target = '_blank'>Visit google</a>
)

const anotherUser = "Ayush"

const reactElement = React.createElement(
     // special syntax hai react ke andar define 
    'a',
    {href: 'https://google.com',target:'_blank'},
    'click me to visit google',
    anotherUser
)

createRoot(document.getElementById('root')).render(
     reactElement
)


/**
 * ==========================================
 * REACT ENTRY POINT: createRoot & root.render
 * ==========================================
 * 
 * 1. WHAT IT DOES:
 *    - Connects the React application to the actual browser DOM.
 *    - Injects the top-level React component tree into an HTML container.
 * 
 * 2. HOW IT WORKS (React 18+):
 *    - createRoot() targets a blank HTML node (usually `<div id="root"></div>`).
 *    - root.render() takes control of that node and paints the UI.
 * 
 * 3. KEY BEHAVIORS:
 *    - Run Once: Only called a single time during application startup.
 *    - Auto-Updates: React handles all future UI updates internally via state.
 *    - Overwrites: Wipes out any existing HTML inside the container on initial load.
 * 
 * 4. MODERN SYNTAX:
 *    import { createRoot } from 'react-dom/client';
 *    const root = createRoot(document.getElementById('root'));
 *    root.root.render(<App />);
 * 
 * 5. DEPRECATION NOTE:
 *    - Old syntax `ReactDOM.render()` is deprecated.
 *    - New `createRoot` API enables modern Concurrent Mode features.
 */


/**
 * 🤔 BUNDLER KYA KARTA HAI? (Simple Words Me)
 * 
 * 1. HTML ke sath: HTML files ko aapas me jodta nahi hai. Bas jo main 'index.html' hai, 
 *    usme final JS aur CSS ki links khud-ba-khud daal (inject) deta hai.
 * 2. JS/JSX ke sath: Hamare saare React components (hundreds of files) ko uthakar 
 *    ek ya do badi files me pack kar deta hai taaki browser asaani se padh sake.
 * 3. CSS ke sath: React files me hum jo `import './style.css'` karte hain, 
 *    use nikal kar HTML ke upar chipka deta hai.
 * 4. Production me: Faltu ke spaces aur comments hatakar code chota (minify) karta hai, 
 *    aur files ka naam badal deta hai taaki browser purana data cache na kare.
 */
8



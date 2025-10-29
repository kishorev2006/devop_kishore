import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState()

  return (
    <>
    
      <h1>FEEDBACK FORM</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          FULLNAME: {count}
        </button>
        <button>EMAIL:</button>
        <button>COMMENTS:</button>
        <button>RATINGS:</button>
        <p>
         
        </p>
      </div>
      <p className="read-the-docs">
        THNAK YOU FOR YOUR FEEDBACK
      </p>
    </>
  )
}

export default App

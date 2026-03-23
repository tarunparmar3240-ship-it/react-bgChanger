import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [color, setColor] = useState("white");

  return (
    <>
      <div className="w-full h-screen duration-200" style={{ backgroundColor: color }}
      >
        <div className="fixed flex flex-wrap justify-center bottom-12 insert-x-0 px-2">
          <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white rounded-3xl">
            <button onClick={() => setColor("red")} className="outline-none rounded-full text-white shadow-lg" style={{ backgroundColor: "red" }}>
              Red
            </button>

            <button onClick={() => setColor("blue")} className="outline-none rounded-full text-white shadow-lg" style={{ backgroundColor: "blue" }}>
              blue
            </button>

            <button onClick={() => setColor("green")} className="outline-none rounded-full text-white shadow-lg" style={{ backgroundColor: "green" }}>
              green
            </button>

            <button onClick={() => setColor("black")} className="outline-none rounded-full text-white shadow-lg" style={{ backgroundColor: "black" }}>
              black
            </button>

            <button onClick={() => setColor("White")} className="outline-none rounded-full text-white shadow-lg" style={{ backgroundColor: "black" }}>
              White
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default App

import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Card from './components/Card.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
// import {Button} from './components/ui/button.tsx'
function App() {
  const [count, setCount] = useState(0)
  const [count2, setCount2] = useState(0) 
  return (
    <>
    {/* <Header />
    <Hero />
    <h1 className="text-3xl font-bold underline text-center decoration-1 text-blue-500">
      Hello world!
    </h1>
    <p>Added new Course React hosted easy now</p>

    <div className='flex'>
      <Card title="Card 1" />
      <Card title="Card 2" />
      <Card title="Card 3" />
    </div>
     <Button>Click me</Button> */}

     <h1>Counter is {count}</h1>
     <div className='card'>Count is {count}</div>
     <div className='mt-2'>
      <button className='custBtn' onClick={() => setCount(count + 1)} style={{margin:"0 10px"}}>Increase</button>
      <button className='custBtn' onClick={() => setCount((prevCount) => Math.max(prevCount - 1, 0))} style={{margin:"0 10px"}}>Decrease</button>
      <button className='custBtn' onClick={() => setCount(0)} style={{margin:"0 10px"}}>Reset</button>
     </div>

     <div>
      <input type="text" placeholder='Enter your name' value={count2}
       className='border border-gray-300 rounded px-4 py-2 mt-4'
       onChange={(e) => setCount2(Number(e.target.value))} />
       <button className='custBtn' onClick={() => {setCount(count2); setCount2(0)}} style={{margin:"0 10px"}}>Set to {count2}</button>
     </div>
    </>
  )
}

export default App  

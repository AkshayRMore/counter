import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  let [count, setCount] = useState(0)
  let addCount =()=>{
    
    setCount(count + 1)
  }
  let removeCount =()=>{
    if(count <= 0){
      alert("can't operate")
    }
    else{
    setCount(count-1)
    }
  }

  return (
    <>
      <h1>Counter</h1>
      <h2>{count}</h2>
      <button onClick={addCount}>ADD</button>  <br/> 
      <button onClick={removeCount}>Remove</button>  
    </>
  )
}

export default App

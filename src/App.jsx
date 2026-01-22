import { useState } from 'react'
import './App.css'
import { useEffect } from 'react'

function App() {
  const [amountseconds, setamountseconds] = useState(0)
  const [minutes, setminutes] = useState (0)
  const [start, setstart] = useState (false)

  useEffect(()=>{
    if(amountseconds === 60){
      setamountseconds(0)
      setminutes((prev) => prev +1  )
    }
    if(start = true){
      setTimeout(()=> {setamountseconds((prev)=> prev +1)},1000);
    }

  })

  return (
    <>
      <h1>Cronometer</h1>
      <h2>{String(minutes).padStart(2, '0')}:{String(amountseconds).padStart(2, '0')}</h2>
      <button className='start' onClick={()=>{(setstart = true)}} >START TIMER</button>
    </>
  )
}

export default App

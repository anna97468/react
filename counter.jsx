import React from 'react'
import{ useState } from 'react'

const Counter  = () => {
    const [count,setCount] = useState(0)
    function handleClick(){
        setCount(count+1)}
  
    function handleDecrement(){
        setCount(count-1)
    }






  return (
    <div>
        <p >Count:{count} </p>
        <button onClick= {handleClick}>Increment</button>
        <br></br>
        <button onClick= {handleDecrement}>decrement</button>
    </div>
  )
}

export default Counter
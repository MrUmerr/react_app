import React, { useState } from 'react'
import Button from './button'

const Counter = () => {
    const [counter, setCounter] = useState(0)

    function increase() {
        setCounter (counter+1)
    }

    function decrease() {
        setCounter (counter-1)
    }

    function reset() {
        setCounter (0)
    }

  return (
    <div>
      <h1>Counter: {counter}</h1>
      <Button onClick={increase} label = "Increase" />
      <Button onClick={decrease} label = "Descrese" />
      <Button onClick={reset} label = "Reset" />
    </div>
  )
}

export default Counter


import React from 'react'

const ClickHandler: React.FC = () => {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    alert('Button clicked!')
  }
  return <button onClick={handleClick}>Click Me</button>
}

export default ClickHandler

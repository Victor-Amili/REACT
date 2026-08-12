import React from 'react'

function Greetings(props) {
  return (
    <div>
        <h1>Hello, {props.name}</h1>
        <h2>Your Age is: {props.age}</h2>
    </div>
  )
}

export default Greetings
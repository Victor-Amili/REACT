import React, { useState } from 'react'

function Button(props) {

  // creating state
  let [count, setcount] = useState(0);
  return (
<>
    <h3>the state count is {count}</h3> <br />
    <button disabled= {props.disabled}>Click Me</button>

</>
)
}

export default Button
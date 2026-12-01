import React from 'react'
import { useState } from 'react'

function LIike() {
  const [name , setname] = useState ("")
  const [Like , setlike] = useState (0)

  const HandleLike = () =>{
    setlike(Like +1)
  }

  const Handledislike = () =>{
    if (Like >0 ){
    setlike(Like - 1)}
  }

  const Reset = () => {
    setlike(0)
  }


  return (
<>
<input type="text" placeholder='Enter you name' 
value={name}
onChange={(e) => setname(e.target.value)}/>

<button onClick={HandleLike}> Like &hearts;</button>
<button onClick={Handledislike} > Dislike &hearts;</button>
<button onClick={Reset}>Reset </button>

<h3> My name is {name} and my like are {Like}</h3>
</>
  )
}

export default LIike

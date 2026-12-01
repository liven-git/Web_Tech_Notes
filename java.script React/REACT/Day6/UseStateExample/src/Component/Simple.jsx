import React, { useState } from 'react'
import Prop_example from './Prop_example'

function Simple() {
    const [name,setname] = useState("")
    const [like , setlike] = useState(0)

    const handleLike = () =>{
        setlike(like+1)
    }

    const handleDislike = () => {
        if (like >0 ){
        setlike(like-1) }
    }

    const Resetlike = () => {
        setlike(0)
    }
  return (
<>
<input type="text" placeholder='Enter your name ' 
value={name }
onChange={(e) => setname(e.target.value)}/>


<button onClick={handleLike}>Like &hearts;</button>
<button onClick={handleDislike}> Dislike &hearts;</button>
<button onClick={Resetlike}> Resetlike</button>

{/* <h3> My name is {name} & my like is are {like}</h3> */}

<Prop_example name={name} like={like}/>
</>


  )
}

export default Simple


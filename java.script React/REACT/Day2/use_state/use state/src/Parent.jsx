import React from 'react'
import Child from './Child'
import { useState } from 'react'

function Parent() {
const[name,setname] = useState("")
const [color,setcolor] = useState("")


  return (
<>
<input type="text" placeholder='Enter you name'
 value={name}
 onChange={(e) => setname(e.target.value)} />


<input type="text" placeholder='Enter you color'
 value={color}
 onChange={(e) => setcolor(e.target.value)} />

 <Child name1={name} color1={color}/>
</>
  )
}

export default Parent

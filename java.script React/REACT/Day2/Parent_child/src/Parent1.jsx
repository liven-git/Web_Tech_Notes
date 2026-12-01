import React from 'react'
import Child1 from './Child1'

function Parent1() {
     let name1 = "lokesh"
    let color = "blue"
  return (
    <div>
       <Child1 name = {name1} color = {color}/>
    </div>
  )
}

export default Parent1

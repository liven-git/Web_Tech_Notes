import React from 'react'

function Listwithkey() {
    const item = [1,2,3,4,5,6,7]

    const listitem = item.map((item,index)=><li key={index}>{item}</li>)
  return (
<>
<ul type = "none">{listitem}</ul>

</>
  )
}

export default Listwithkey
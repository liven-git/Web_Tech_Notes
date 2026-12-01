import React from 'react'

function Listwithoutkey() {
    const items = [1,2,3,4,5,6,7]

    const listitem = items.map((item)=><li>{item}</li>)
  return (
<>
<ul type="none">{listitem}</ul>

</>
  )
}

export default Listwithoutkey

import React, { useMemo, useState } from 'react'

function Example() {

    const [add,setAdd] = useState(0)
    const [sub,setSub] = useState(100)

       const handleAdd = () => {
        setAdd(add + 1)
    }

    const handlesub = () => {
        setSub(sub - 1)
    }

    // function Multiply () {
    //     console.log("hy")
    // } 

    const multi1 = useMemo(function Multiply(){
        console.log("hy");
    },[add,sub])
  return (
  <>
  <h2> useMemo Example</h2>
  {multi1}

  <button onClick={handleAdd}>Addition</button>
  <span>Add : {add}</span>
   <button onClick={handlesub}>Subtract</button>
   <span> Sub : {sub}</span>

  
  </>
  )
}

export default Example

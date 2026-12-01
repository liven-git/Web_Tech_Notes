import React, { useRef } from 'react'

function UnControlledCom() {
        const refobjects = useRef();
        console.log(refobjects);

    function handleSubmit(e){
        e.preventDefault()
        console.log((refobjects.current.value).length);
    }
    
  return (
  <>
  <form action="" onSubmit={handleSubmit}>
    Name :- <input type="text" ref={refobjects}/>
    <button type='submit'>Submit</button>
  </form>
  </>
  )
}

export default UnControlledCom

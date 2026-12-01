import React, { useContext } from 'react'
import { Datacontext } from './REACT/day3/contex Api/contex/src/Componet/Parent'

function Child() {
  const name1 = useContext(Datacontext)

  return (
    <>
      <h1>hy my name is {name1}</h1>
    </>
  )
}

export default Child
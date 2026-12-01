import React from 'react'
import { DataContext } from './Parent'

function Child() {
  return (
    <>
    <DataContext.Consumer>
        {
            (name1) =>(
                <h1>hy my name is {name1}</h1>
            )
        }
    </DataContext.Consumer>
    </>
  )
}

export default Child
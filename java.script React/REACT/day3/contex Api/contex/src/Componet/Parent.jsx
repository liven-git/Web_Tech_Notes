// import React, { createContext } from 'react'
// import Child from './Child'

// // 1. Call createContext as a function with ()
// const Datacontext = createContext()

// function Parent() {
//   let name1 = "lokesh"
//   return (
//     <>
//       {/* 2. Capitalize .Provider */}
//       <Datacontext.Provider value={name1}>
//         <Child />
//       </Datacontext.Provider>
//     </>
//   )
// }

// export default Parent
// export { Datacontext }

// // ========================================================

// import React, { createContext } from 'react'
// import Child from './Child'

// // Fixed: Invoked createContext() as a function
// // const Datacontext = createContext()

// // function Parent() {
// //   let name1 = "lokesh"
// //   return (
// //     <>
// //       {/* Fixed: Capitalized Provider */}
// //       <Datacontext.Provider value={name1}>
// //         <Child />
// //       </Datacontext.Provider>
// //     </>
// //   )
// // }

// // export default Parent
// // export { Datacontext }


import React, { createContext } from 'react'
import Child from '../../../../../../Child'

// 1. Create and export the context
export const Datacontext = createContext()

function Parent() {
  let name1 = "lokesh"

  return (
    <>
      <Datacontext.Provider value={name1}>
        <Child />
      </Datacontext.Provider>
    </>
  )
}

export default Parent
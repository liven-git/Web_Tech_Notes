import React, { useEffect, useState } from 'react'

// function SimpleExample() {

//     const [like , setlike] = useState("")

//     useEffect(()=>{
//         console.log("every time render.....")
//     })

//     function handleclick(){
//         setlike(like+1)
//     }
//   return (
// <>

// <h1>{like} &nbsp;</h1>
// <button onClick={handleclick}>like</button>
// </>
//   )
// }

// export default SimpleExample

// =================================================

// function SimpleExample() {

//     const [like , setlike] = useState("")

//     useEffect(()=>{
//         console.log("every time render.....")
//     },[])

//     function handleclick(){
//         setlike(like+1)
//     }
//   return (
// <>

// <h1>{like} &nbsp;</h1>
// <button onClick={handleclick}>like</button>
// </>
//   )
// }

// export default SimpleExample

// =====================================================


function SimpleExample() {

    const [like , setlike] = useState(0)
    const [Followers,setfollow] = useState(0)

    useEffect(()=>{
        console.log("every time render.....")
    },[like,Followers])

    function handleclick(){
        setlike(like+1)
    }

     function handleclick1(){
        setfollow(Followers+1)
    }


  return (
<>

<h1>like :- {like} &nbsp;</h1>
<h1>Follower :- {Followers}</h1>
<button onClick={handleclick}>like</button>
<button onClick={handleclick1}>Followers</button>
</>
  )
}

export default SimpleExample


// import React, { useState } from 'react'

// function ControlledCom() {
//     const [name,setname] = useState("")
//     const [password,setpassword] = useState ("")

//     function handlename(e){
//         const capName = e.target.value.toUpperCase();
//         setname(capName)
//     }

//     function handlepass(e){
//         const len = e.target.value.tLlowerCase();
//         setpassword(len)
//     }
    
//   return (
// <>
// <form action="">
//     <div>
//         <label htmlFor="">Name</label>
//         <input type="text" value={name} onChange={handlename}/>
//     </div>
//     <div>
//         <label htmlFor="">password</label>
//         <input type="text" value={password} onChange={handlepass} />
//     </div>
// </form>
// {name}
// {password}
// </>
//   )
// }

// export default ControlledCom

// =====================================================================

// ALTERNAT WAY
// =========================================================

// import React, { useState } from 'react'

// function ControlledCom() {
//     const [name, setname] = useState("")
//     const [password, setpassword] = useState("")

//     function handleChange(e) {
//         if (e.target.name === 'name') {
//             const capName = e.target.value.toUpperCase();
//             setname(capName)
//         } else {
//             const capPass = e.target.value.toUpperCase();
//             setpassword(capPass)
//         }
//     }

//     return (
//         <>
//             <form action="">
//                 <div>
//                     <label htmlFor="name">Name</label>
//                     {/* Fixed: Added name="name" and id="name" */}
//                     <input 
//                         type="text" 
//                         name="name" 
//                         id="name" 
//                         value={name} 
//                         onChange={handleChange} 
//                     />
//                 </div>
//                 <div>
//                     <label htmlFor="password">Password</label>
//                     {/* Fixed: Added name="password", id="password", and changed type to password */}
//                     <input 
//                         type="password" 
//                         name="password" 
//                         id="password" 
//                         value={password} 
//                         onChange={handleChange} 
//                     />
//                 </div>
//             </form>
//             <p>Name: {name}</p>
//             <p>Password: {password}</p>
//         </>
//     )
// }

// export default ControlledCom


import React, { useState } from 'react'

function ControlledCom() {
    const [name, setname] = useState("")
    const [password, setpassword] = useState("")
    // Fixed 1: Declared email state
    const [email, setEmail] = useState("")

    function handleChange(e) {
        if (e.target.name === 'name') {
            const capName = e.target.value.toUpperCase();
            setname(capName);
        } else if (e.target.name === 'Email') { // Fixed 2: Changed e.target.Email to e.target.name
            const capEmail = e.target.value.toUpperCase();
            setEmail(capEmail);
        } else {
            const capPass = e.target.value.toUpperCase();
            setpassword(capPass);
        }
    }

    return (
        <>
            <form action="">
                <div>
                    <label htmlFor="name">Name</label>
                    <input 
                        type="text" 
                        name="name" 
                        id="name" 
                        value={name} 
                        onChange={handleChange} 
                    />
                </div>
                <div>
                    <label htmlFor="password">Password</label>
                    <input 
                        type="password" 
                        name="password" 
                        id="password" 
                        value={password} 
                        onChange={handleChange} 
                    />
                </div>
                <div>
                    <label htmlFor="Email">Email</label>
                    {/* Fixed 3: Lowercase type="email" */}
                    <input 
                        type="email" 
                        name="Email" 
                        id="Email" 
                        value={email} 
                        onChange={handleChange} 
                    />
                </div>
            </form>
            <p>Name: {name}</p>
            <p>Password: {password}</p>
            <p>Email : {email}</p>
        </>
    )
}

export default ControlledCom
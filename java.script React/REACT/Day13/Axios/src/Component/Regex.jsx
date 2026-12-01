import React, { useState } from 'react'

function App() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("") // Fixed casing to setPassword
    const [message, setMessage] = useState("")

    function handleSubmit(e) {
        e.preventDefault()

        let emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
        let passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/

        if (!emailRegex.test(email)) {
            setMessage("invalid Email")
            return
        }

        if (!passwordRegex.test(password)) {
            setMessage("password must contain 8 characters, one lower, one upper, one special, one number")
            return
        }

        let userData = { email, password }
        localStorage.setItem('user', JSON.stringify(userData))
        setMessage("user data saved to localstorage")

        setEmail('')
        setPassword('')
    }

    return (
        <>
            <form onSubmit={handleSubmit}>
                <input 
                    type="text" 
                    placeholder='Enter Email' 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                /> <br />
                <input 
                    type="password" 
                    placeholder='Enter password' 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)} 
                /> <br /> {/* Fixed setEmail to setPassword and changed type to password */}
                <button type='submit'>Login</button>
            </form>
            
            <p>{message}</p>
        </>
    )
}

export default App
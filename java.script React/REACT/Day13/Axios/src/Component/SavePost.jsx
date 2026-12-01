import React, { useState } from 'react'
import axios from 'axios'

function SavePost() {
    const [title, setTitle] = useState("")
    const [body, setBody] = useState("")

    const handleSubmit = (e) => {
        e.preventDefault() // Fixed lowercase 'd' to uppercase 'D'
        
        axios.post("https://jsonplaceholder.typicode.com/posts", { title, body, userId: 1 })
            .then((res) => {
                console.log("post create succesfully", res.data);
            })
            .catch((error) => {
                console.log(error) // Passed 'error' parameter into catch
            })
    }

    return (
        <>
            <form onSubmit={handleSubmit}>
                Title : <input type="text" placeholder='Enter Your title' value={title} onChange={(e) => setTitle(e.target.value)} />
                body : <input type="text" placeholder='Enter body' value={body} onChange={(e) => setBody(e.target.value)} /> {/* Fixed settitle to setBody */}
                <button type='submit'>Add post</button>
            </form>
        </>
    )
}

export default SavePost
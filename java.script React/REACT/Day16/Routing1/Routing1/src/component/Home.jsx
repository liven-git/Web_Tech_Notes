import React from 'react'
import {Link, useNavigate} from 'react-router'

function Home() {
    const navigation = useNavigate();
    // const name1 = "lokesh"

    let handleClick = () =>{
        navigation('/blog')
    }
  return (
<>
<h1>Hi i am Home</h1>

<Link to="/blog">Blog</Link>
<Link to="/contact-us">contact</Link>

<button onClick={handleClick}>Blog</button>


</>  
  )
}

export default Home

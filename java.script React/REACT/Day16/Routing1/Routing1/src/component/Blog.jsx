import React from 'react'
import { Link } from 'react-router'

function Blog() {
  return (
 <>
 <h1>
    Hi I am blog page
 </h1>

 <Link to="/">Home</Link>
<Link to="/contact-us">contact</Link>
 </>
  )
}

export default Blog

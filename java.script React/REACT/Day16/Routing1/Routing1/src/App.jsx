import React from 'react'
import {BrowserRouter,Route,Routes} from 'react-router'
import Home from './component/Home'
import Blog from './component/Blog'
import Contact from './component/Contact'



function App() {
  return (
<>
<BrowserRouter>
<Routes>
  <Route path="/" element={<Home/>}></Route>
  <Route path="/blog" element={<Blog/>}></Route>
  <Route path="/contact-us" element={<Contact/>}></Route>
</Routes>
</BrowserRouter>
</>
  )
}

export default App


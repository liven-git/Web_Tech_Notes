import React from 'react'

import Navbar from './Navbar'

function UseCallBack() {
    const [count, setcount] = useState(0)

    function handlecount() {
        setcount(count + 1)
    }

    const loggeduser = useCallback(() => {
        console.log("logged out")
    }, [])

    const handleLogin = useCallback(() => {
        console.log("logged in")
    }, [])

  return (
    <>
      <Navbar logout={loggeduser} login={handleLogin} />

      <h2>count:{count}</h2>
      <button onClick={handlecount}>Increase Count</button>
    </>
  )
}

export default UseCallBack


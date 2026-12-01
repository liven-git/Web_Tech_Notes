import { decrement, increment, reset } from "./features/counter/CounterSlice"
import { useDispatch , useSelector } from "react-redux"
import { decrement,increment,reset } from "./features/counter/CounterSlice"
import container1 from './Container1'


function App(){
  const count1 = useSelector((state)=>state.count.value)
  const dispatch = useDispatch()
return (
  <>
  <h3>Redux ToolLit Example</h3>

  <h3>count : {count1}</h3>
  <button onClick={()=>dispatch(increment)}>increment</button>
  <button onClick={()=>dispatch(decrement)}>decrement</button>
  <button onClick={()=>dispatch(reset)}>reset</button>
  
 
  </>
)
}

export default App
import { useDispatch, useSelector } from "react-redux";
import { decrement, increment, reset } from "./features/counter/CounterSlice";

function App() {
  // Fixed: matching store reducer key 'counter' instead of 'count'
  const count1 = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <>
      <h3>Redux Toolkit Example</h3>
      <h3>count : {count1}</h3>
      {/* Fixed: invoking actions with () */}
      <button onClick={() => dispatch(increment())}>increment</button>
      <button onClick={() => dispatch(decrement())}>decrement</button>
      <button onClick={() => dispatch(reset())}>reset</button>
    </>
  );
}

export default App;
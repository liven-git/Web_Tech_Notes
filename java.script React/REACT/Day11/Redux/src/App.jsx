import React from "react";
import { Provider } from "react-redux";
import BookContainer from "./ReduxContainer/BookContainer";
import store from "./ReduxContainer/Store";

function App(){
  return (
    <>
      <Provider store={store}>
        <BookContainer/>
      </Provider>
    </>
  );
}

export default App; // <-- Add this line

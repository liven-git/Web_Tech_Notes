import {configureStore} from "@reduxjs/toolkit"
import counterReducer1 from "../features/counter/CounterSlice"


export const store1 = configureStore({
    reducer : {
        counter : counterReducer1 
    }
})
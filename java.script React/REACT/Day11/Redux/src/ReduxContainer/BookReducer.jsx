import { BUY_BOOK, SELL_BOOK } from "./Booktypes"


const initialstate = {
    NumberOfBook : 100,
}

export const BookReducer = (state = initialstate,action) => {
    switch(action.type){
        case BUY_BOOK:
            return{
                ...state,
                NumberOfBook : state.NumberOfBook -1
            };
        case SELL_BOOK:
            return{
                ...state,
                NumberOfBook : state.NumberOfBook +1
      
            }
            default : 
            return state;
    } 
}


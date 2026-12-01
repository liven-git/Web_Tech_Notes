import React from "react";
import { buy_book, sell_book } from "./BookAction";
import { useSelector, useDispatch } from 'react-redux';

function BookContainer() {
    // Fixed: Match the reducer's property name (NumberOfBook)
    const NoofBooks = useSelector((state) => state.NumberOfBook);
    const dispatch = useDispatch();

    return (
        <>
            <div>BookContainer</div>
            <h2>NO of Book - {NoofBooks}</h2>

            <button onClick={() => dispatch(buy_book())}>Buy Book</button>
            {/* Fixed button label to "Sell Book" */}
            <button onClick={() => dispatch(sell_book())}>Sell Book</button>
        </>
    );
}

export default BookContainer;
import { BUY_BOOK, SELL_BOOK } from "./Booktypes";

export const buy_book = () => {
    return {
        type: BUY_BOOK
    };
};

export const sell_book = () => {
    return {
        type: SELL_BOOK // Fixed: Should return SELL_BOOK
    };
};


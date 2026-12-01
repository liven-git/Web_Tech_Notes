import { createStore } from 'redux'; // Fixed: createStore (camelCase)
import { BookReducer } from './BookReducer';

const store = createStore(BookReducer);
export default store;   
import { createStore, applyMiddleware, combineReducers } from "redux";
import userReducer from "./useReducer";
import { thunk } from "redux-thunk";

const rootReducer = combineReducers({
    users: userReducer
});

const store = createStore(
    rootReducer,
    applyMiddleware(thunk)
);

export default store;

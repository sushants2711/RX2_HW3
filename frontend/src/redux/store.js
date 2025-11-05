import { applyMiddleware, createStore } from "redux";
import { inventoryReducer } from "./inventoryReducer";
import { thunk } from "redux-thunk";

export const store = createStore(inventoryReducer, applyMiddleware(thunk));
import { configureStore } from "@reduxjs/toolkit";
import searchReducer from "./festures/searchSlice";
import collectionReducer from "./festures/collectionSlice";

export const store = configureStore({
    reducer:{
        search: searchReducer,
        collection: collectionReducer,
    }
})
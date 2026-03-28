import { configureStore } from "@reduxjs/toolkit";
import product from "../slice/productSlice"

const store = configureStore({
    reducer: {
        product,
    }
})

export default store;
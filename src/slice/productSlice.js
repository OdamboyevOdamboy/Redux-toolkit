import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    count: 0,
    totalPrice: 0,
    products: []
}

const productSlice = createSlice({
    name: "product",
    initialState,
    reducers: {
        addToCart: (state, action) => {
            state.count += 1;
            state.totalPrice += action.payload.price;
            state.products.push(action.payload)
        },
        removeFromCart: state => {
            state.count -= 1;
        },
    } 
})

export const {addToCart, removeFromCart} = productSlice.actions;
export default productSlice.reducer;
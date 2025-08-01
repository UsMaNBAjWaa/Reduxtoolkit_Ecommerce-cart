import { createSlice } from "@reduxjs/toolkit";
const initialState = {
    carts: [],
}
const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const existingItem = state.carts.findIndex((item) => item.id === action.payload.id);
            if (existingItem >= 0 && action.payload.type === "plus") {
                state.carts[existingItem].qnty += 1;
            }
            else if (existingItem >= 0 && action.payload.type === "minus") {
                if (state.carts[existingItem].qnty > 1) {
                    state.carts[existingItem].qnty -= 1;
                }
                else {
                    const updatedCarts = state.carts.filter((item) => item.id !== action.payload.id);
                    state.carts = updatedCarts;
                }
            }
            else {
                action.payload.qnty = 1;
                state.carts = [...state.carts, action.payload];
            }
        },

        removeToCart: (state, action) => {
            state.carts = state.carts.filter((item) => item.id !== action.payload.id);
        },

        removeAllCart: (state) => {
            state.carts = [];
        }

    }
});
export const { addToCart, removeToCart, removeAllCart } = cartSlice.actions;
export default cartSlice.reducer;
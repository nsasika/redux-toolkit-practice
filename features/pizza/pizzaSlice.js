import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    pizzaBase: 1000
}

const pizzaSlice = createSlice({
    name: "pizza",
    initialState,
    reducers:{
        pizza_order: (state) => {
            state.pizzaBase--;
        }
    }
})

export const { pizza_order } = pizzaSlice.actions;
export default pizzaSlice.reducer;

console.log(pizzaSlice);
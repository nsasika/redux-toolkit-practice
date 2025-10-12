import { createSlice } from "@reduxjs/toolkit";
import { pizza_order } from "../pizza/pizzaSlice.js";
const initialState = {
    burgerBase: 500
}

const burgerSlice = createSlice({
    name: "burger",
    initialState,
    reducers:{
        burger_order: (state) => {
            state.burgerBase--;
        }
    },
    // additional reducer to handle pizza orders
    extraReducers:(builder)=>{
       builder.addCase(pizza_order, (state)=>{
          state.burgerBase--;
       }) 
    }
});

export const { burger_order } = burgerSlice.actions;
export default burgerSlice.reducer;

console.log(burgerSlice);
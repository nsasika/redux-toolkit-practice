import store from "./app/store.js";
import { burger_order } from "./features/burger/burgerSlice.js";
import { pizza_order } from "./features/pizza/pizzaSlice.js";
import { fetchProducts } from "./features/products/productSlice.js";

console.log("Initial state: ", store.getState());
const unsubscribe = store.subscribe(() => {
  console.log("Updated state: ", store.getState());
});

// store.dispatch(pizza_order());
// store.dispatch(pizza_order());
// store.dispatch(burger_order());
// store.dispatch(pizza_order());
store.dispatch(fetchProducts());
unsubscribe();

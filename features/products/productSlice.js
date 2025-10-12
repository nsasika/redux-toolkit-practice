import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  products: [],
  loading: false,
  error: "",
};

const fetchProducts = createAsyncThunk("product/fetchProducts", async () => {
  const response = await axios.get("https://fakestoreapi.com/products");
  return response.data.map((product) => product.title);
});

const productsSlice = createSlice({
  name: "product",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchProducts.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(fetchProducts.fulfilled, (state, action) => {
      (state.loading = false),
        (state.products = action.payload),
        (state.error = "");
    });
    builder.addCase(fetchProducts.rejected, (state, action) => {
      (state.loading = false),
        (state.products = []),
        (state.error = action.error.message);
    });
  },
  reducers: {},
});

console.log(productsSlice);

export { fetchProducts };
export default productsSlice.reducer;

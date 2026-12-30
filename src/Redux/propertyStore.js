import { configureStore } from "@reduxjs/toolkit";
import propertySlice from "./Slice/propertySlice"
import wishlistSlice from "./Slice/wishlistSlice"


const propertyStore=configureStore({
    reducer:{
        propertyReducer:propertySlice,
        wishlistReducer:wishlistSlice
    }
})

export default propertyStore
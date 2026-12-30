import { configureStore } from "@reduxjs/toolkit";
import propertySlice from "./Slice/propertySlice"


const propertyStore=configureStore({
    reducer:{
        propertyReducer:propertySlice
    }
})

export default propertyStore
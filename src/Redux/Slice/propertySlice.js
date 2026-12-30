
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchProperty = createAsyncThunk(
    "fetchProperty/properties",
    async () => {
        const result = await axios.get('http://localhost:3000/properties')
        return result.data
    }
)

const propertySlice = createSlice({
    name: "property",

    initialState: {
        allProperty: [],
        filterProperty: []
    },

    reducers: {
        filterProperty: (state, action) => {
            state.allProperty = state.filterProperty.filter(item =>
                item.locality.toLowerCase().includes(action.payload.toLowerCase())
            )
        },

        showAllProperty: (state) => {
            state.allProperty = state.filterProperty
        }
    },

    extraReducers: (builder) => {
        builder.addCase(fetchProperty.fulfilled, (state, action) => {
            state.allProperty = action.payload
            state.filterProperty = action.payload
        })
    }
})

export const { filterProperty, showAllProperty } = propertySlice.actions
export default propertySlice.reducer

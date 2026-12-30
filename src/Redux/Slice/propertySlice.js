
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
        },

        searchProperty: (state, action) => {
            state.allProperty = state.filterProperty.filter(item => item.title.toLowerCase().includes(action.payload))
        },
        searchLocation: (state, action) => {
            state.allProperty = state.filterProperty.filter(item => item.locality.toLowerCase().includes(action.payload))
        },
        searchCategory: (state, action) => {
            state.allProperty = state.filterProperty.filter(item => item.category.toLowerCase().includes(action.payload))
        },
        filterAmount: (state, action) => {
            state.allProperty = state.filterProperty.filter(item => Number(item.rent) <= Number(action.payload)
            )
        }
    },

    extraReducers: (builder) => {
        builder.addCase(fetchProperty.fulfilled, (state, action) => {
            state.allProperty = action.payload
            state.filterProperty = action.payload
        })
    }
})

export const { filterProperty, showAllProperty, searchProperty, searchCategory, searchLocation, filterAmount } = propertySlice.actions
export default propertySlice.reducer

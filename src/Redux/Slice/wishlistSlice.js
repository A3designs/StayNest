import { createSlice } from "@reduxjs/toolkit";

const wishlistSlice = createSlice({
    name: "wishlist",

    initialState: {
        wishlist: [],
    },

    reducers: {
        setWishlist(state, action) {
            state.wishlist = action.payload;
        },
        addWishlistItem(state, action) {
            state.wishlist.push(action.payload);
        },
        removeWishlistItem(state, action) {
            state.wishlist = state.wishlist.filter(
                (item) => item.id !== action.payload
            );
        },
    },
});

export const { setWishlist, addWishlistItem, removeWishlistItem } =
    wishlistSlice.actions;

export default wishlistSlice.reducer;

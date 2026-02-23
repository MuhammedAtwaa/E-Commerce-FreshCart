import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { WishlistProduct, WishlistResponse } from "../types/wishlist.type";

export interface WishlistState {
  items: WishlistProduct[];
  count: number;
  isLoading: boolean;
  error: string | null;
}

const initialState: WishlistState = {
  items: [],
  count: 0,
  isLoading: false,
  error: null,
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    // تعبئة البيانات من الـ API (GET)
    setWishlistInfo: (state, action: PayloadAction<WishlistResponse>) => {
      state.items = action.payload.data;
      state.count = action.payload.count;
    },

    removeFromWishlist: function (
      state,
      action: PayloadAction<{ id: string }>,
    ) {
      const productId = action.payload.id;
      const removedProduct = state.items.find((item) => item.id === productId);

      if (removedProduct) {
        state.items = state.items.filter((item) => item.id !== productId);
        state.count = state.items.length;
      }
    },

    setWishlistLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setWishlistError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const wishlistReducer = wishlistSlice.reducer;
export const {
  setWishlistInfo,
  removeFromWishlist,
  setWishlistLoading,
  setWishlistError,
} = wishlistSlice.actions;

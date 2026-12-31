import { createSlice } from '@reduxjs/toolkit';
import plants from '../indoor-plants.json';

const toggleCartItemReducer = (state) => {
    state.showCartItem = !state.showCartItem;
};

const incrementItemQuantityReducer = (state, action) => {
    const { payload: index } = action;
    if (state.items[index]) {
        state.items[index].quantity++;
    }
};

const decrementItemQuantityReducer = (state, action) => {
    const { payload: index } = action;
    if (state.items[index] && state.items[index].quantity > 0) {
        state.items[index].quantity--;
    }
};

const deleteCartItemReducer = (state, action) => {
    const { payload: index } = action;
    if (state.items[index]) {
        state.items[index].quantity = 0;
    }
};

export const CartSlice = createSlice({
    name: 'cart',
    initialState: {
        "items" : plants.map( plant => ({ ...plant, quantity: 0 })),
        "showCartItem" : false,
    },
    reducers: {
        toggleCartItem: toggleCartItemReducer,
        deleteCartItem: deleteCartItemReducer,
        incrementItemQuantity: incrementItemQuantityReducer,
        decrementItemQuantity: decrementItemQuantityReducer,
    },
});

export const { toggleCartItem, deleteCartItem, incrementItemQuantity, decrementItemQuantity } = CartSlice.actions;

export default CartSlice.reducer;

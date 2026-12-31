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

const updateQuantityReducer = (state, action, newQuantity) => {
    const { payload: index } = action;
    if (state.items[index]) {
        state.items[index].quantity = newQuantity;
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
        addItem: incrementItemQuantityReducer,
        removeItem: decrementItemQuantityReducer,
        updateQuantity: updateQuantityReducer,
    },
});

export const { toggleCartItem, deleteCartItem, addItem, removeItem, updateQuantity } = CartSlice.actions;

export default CartSlice.reducer;

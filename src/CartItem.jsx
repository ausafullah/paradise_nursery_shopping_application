import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { incrementItemQuantity, decrementItemQuantity, toggleCartItem, deleteCartItem } from "./CartSlice";

import "./CartItem.css";

const CartItem = () => {

    const [ displayCheckoutAlert, setDisplayCheckoutAlert ] = useState(false);

    const cartItems = useSelector( (state) => state.cart.items );
    const dispatch = useDispatch();

    const totalAmount = cartItems.reduce( (total, item) => total + item.quantity * item.cost, 0 );

    const handleIncrementItemQuantity = (index) => {
        dispatch(incrementItemQuantity(index));
    };
    const handleDecrementItemQuantity = (index) => {
        dispatch(decrementItemQuantity(index));
    };

    const handleItemDeletion = (index) => {
        dispatch(deleteCartItem(index));
    };

    return (
        <div id="cart_item_containter">

            <div className="cart-item-heading-container">
                <div>
                    <h2 className="cart-item-total-amount-header">Total Amount : ₹ {totalAmount}</h2>
                </div>
                <div className="cart-item-actions">
                    <button onClick={ () => dispatch(toggleCartItem()) } className="incrementButton">Continue Shopping</button>
                    <button onClick={ () => setDisplayCheckoutAlert(true) } className="incrementButton" disabled={ displayCheckoutAlert || totalAmount === 0 }>Checkout</button>
                </div>
            </div>

            <div id="checkout-alert" className={ displayCheckoutAlert ? "" : "display_none"}>
                <h2>Checkout : Coming Soon</h2>
                Note : Checkout functionality is not within assigment's scope, hence is not implemented.
                <button id="close-checkout-alert" onClick={ () => setDisplayCheckoutAlert(false) } className="delete-button">Close</button>
            </div>

            { cartItems.map( (item, index) => {
                if (item.quantity <= 0) return null;
                return (
                    <div key={index} className="item_tile">
                        <img src={item.image} alt={item.name} />
                        <p>{item.name}</p>
                        <table>
                            <tr>
                                <td>Price</td>
                                <td>:</td>
                                <td>₹{item.cost}</td>
                            </tr>
                            <tr>
                                <td>Quantity</td>
                                <td>:</td>
                                <td>
                                    <div className="itemCounterClubbedButtons">
                                        <button onClick={ () => handleDecrementItemQuantity(index) } className="decrementButton" disabled={ item.quantity <= 1  }>-</button>
                                        <div className="item-counter">{item.quantity}</div>
                                        <button onClick={ () => handleIncrementItemQuantity(index) } className="incrementButton">+</button>
                                    </div>
                                </td>
                            </tr>
                            <tr>
                                <td>Item Cost</td>
                                <td>:</td>
                                <td>₹{item.cost*item.quantity}</td>
                            </tr>
                        </table>
                        <button onClick={ () => handleItemDeletion(index) } className="delete-button">Delete</button>
                    </div>
                );
            })}

        </div>
    );
};

export default CartItem;

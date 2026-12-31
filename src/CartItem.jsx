import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addItem, removeItem, toggleCartItem, deleteCartItem } from "./CartSlice";

import "./CartItem.css";

const CartItem = () => {

    const [ displayCheckoutAlert, setDisplayCheckoutAlert ] = useState(false);

    const dispatch = useDispatch();
    const cartItems = useSelector( (state) => state.cart.items );
    const cartItemCount = useSelector((state) =>
        state.cart.items.reduce((total, item) => total + item.quantity, 0)
    );

    const totalAmount = cartItems.reduce( (total, item) => total + item.quantity * item.cost, 0 );

    return (
        <>
            <header className="site-header">
                <div className="site-brand">
                    <img className="site-logo" src="favicon.svg" alt="" />
                    <div>
                        <div className="company_name">Paradise Nursury</div>
                        <div className="company_tag_line">Step Closer to Nature</div>
                    </div>
                </div>

                <nav className="header-nav" aria-label="Main navigation">
                    <button className="nav-button" onClick={ () => dispatch(toggleCartItem()) } >Home</button>
                    <button className="nav-button" onClick={ () => dispatch(toggleCartItem()) } >Product List</button>
                    <button className="nav-button" onClick={ () => dispatch(toggleCartItem()) } >Cart</button>
                    <button className="cart_button" onClick={ () => dispatch(toggleCartItem()) } >
                        <span className="cart_item_counter">{cartItemCount}</span>
                        <img className="site-logo cart_logo" src="cart_icon.svg" alt="" />                
                    </button>
                </nav>
            </header>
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
                        <div key={index} className={`item_tile ${item.name}`}>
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
                                            <button onClick={ () => dispatch(removeItem(index)) } className="decrementButton" disabled={ item.quantity <= 0 }>-</button>
                                            <div className="item-counter">{item.quantity}</div>
                                            <button onClick={ () => dispatch(addItem(index)) } className="incrementButton">+</button>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td>Item Cost</td>
                                    <td>:</td>
                                    <td>₹{item.cost*item.quantity}</td>
                                </tr>
                            </table>
                            <button onClick={ () => dispatch(deleteCartItem(index)) } className="delete-button">Delete</button>
                        </div>
                    );
                })}

            </div>
        </>
    );
};

export default CartItem;

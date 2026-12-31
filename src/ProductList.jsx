import { useSelector, useDispatch } from "react-redux";
import { addItem, toggleCartItem } from "./CartSlice";

import "./ProductList.css";

const ProductList = () => {

    const dispatch = useDispatch();
    const cartItems = useSelector( (state) => state.cart.items );
    const cartItemCount = useSelector((state) =>
        state.cart.items.reduce((total, item) => total + item.quantity, 0)
    );
    
    const plantCategories = ["Air Purifying","Decorative Foliage","Large Indoor Plants","Low-Light Tolerant","Succulents & Cacti"]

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

            <div id="product_list_containter">

                { plantCategories.map( (category) => (

                    <div key={category} className="category">
                        <h2 className="category_header">{category}</h2>

                        <div className="category_items">
                            { cartItems.map( (item, index) => {

                                if (!item.categories.includes(category)) return null;

                                return (
                                    <div key={index} className={`item_tile ${item.name}`}>
                                        <img src={item.image} alt={item.name} />
                                        <p>{item.name}</p>
                                        <p> ₹{item.cost}</p>
                                        {  item.quantity === 0 ? (
                                            <button onClick={ () => dispatch(addItem(index)) }>Add to Cart</button>
                                        ) : (
                                            <button disabled>Added to Cart</button>
                                        )}
                                    </div>
                                );
                            })}
                        </div>

                    </div>

                ))}
            </div>
        </>
    );
};

export default ProductList;

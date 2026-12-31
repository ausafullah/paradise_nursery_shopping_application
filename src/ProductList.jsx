import { useSelector, useDispatch } from "react-redux";
import { incrementItemQuantity } from "./CartSlice";

import "./ProductList.css";

const ProductList = () => {

    const cartItems = useSelector( (state) => state.cart.items );
    const dispatch = useDispatch();
    
    const plantCategories = ["Air Purifying","Decorative Foliage","Large Indoor Plants","Low-Light Tolerant","Succulents & Cacti"]

    const handleAddToCart = (index) => {
        dispatch(incrementItemQuantity(index));
    };

    return (
        <div id="product_list_containter">

            { plantCategories.map( (category) => (

                <div key={category} className="category">
                    <h2 className="category_header">{category}</h2>

                    <div className="category_items">
                        { cartItems.map( (item, index) => {

                            if (!item.categories.includes(category)) return null;

                            return (
                                <div key={index} className="item_tile">
                                    <img src={item.image} alt={item.name} />
                                    <p>{item.name}</p>
                                    <p> ₹{item.cost}</p>
                                    {  item.quantity === 0 ? (
                                        <button onClick={ () => handleAddToCart(index) }>Add to Cart</button>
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
    );
};

export default ProductList;

import { useSelector, useDispatch } from "react-redux";
import { toggleCartItem } from "./CartSlice";
import company_info from './company_info.json'
import "./Header.css";

const Header = () => {

    const dispatch = useDispatch();
    const cartItemCount = useSelector((state) =>
        state.cart.items.reduce((total, item) => total + item.quantity, 0)
    );

    return (
        <header className="site-header">
            <div className="site-brand">
                <img className="site-logo" src="/favicon.svg" alt="" />
                <div>
                    <div className="company_name">{company_info.company_name}</div>
                    <div className="company_tag_line">{company_info.company_tag_line}</div>
                </div>
            </div>

            <nav className="header-nav" aria-label="Main navigation">
                <button className="cart_button" onClick={ () => dispatch(toggleCartItem()) } >
                    <span className="cart_item_counter">{cartItemCount}</span>
                    <img className="site-logo cart_logo" src="/cart_icon.svg" alt="" />                
                </button>
            </nav>
        </header>
    )
}

export default Header

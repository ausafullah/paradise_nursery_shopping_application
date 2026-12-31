import { useState } from 'react';
import { useSelector } from "react-redux";
import company_info from './company_info.json'
import background_image from "./assets/background_image.jpg"
import "./AboutUs.css";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import ProductList from "./ProductList.jsx";
import CartItem from "./CartItem.jsx";


const AboutUs = () => {

    const [ showHeader, setShowHeader ] = useState(false);
    const showCartItem = useSelector( (state) => state.cart.showCartItem );


    if (showHeader) {
        return (
            <>
                <Header />
                <main className="app_content">
                    { showCartItem ? <CartItem /> : <ProductList /> }
                </main>
                <Footer />
            </>
        );
    }
    return (
        <>
            <div
                className={`container_about_us ${showHeader ? 'display_none' : ''}`}
                style={{ backgroundImage: `url("${background_image}")` }}
            >
                <div className="about_us_content">

                    <header className="site-header">
                        <div className="site-brand">
                            <img className="site-logo" src="/favicon.svg" alt="" />
                            <div>
                                <div className="company_name">{company_info.company_name}</div>
                                <div className="company_tag_line">{company_info.company_tag_line}</div>
                            </div>
                        </div>

                        <nav className="header-nav" aria-label="Main navigation">
                            <button id="button_get_started" onClick={ () => setShowHeader(true) }>Get Started</button>
                        </nav>
                    </header>

                    {
                        company_info.company_description.map((item) => (
                            <div className="company_description">{item}</div>
                        ))
                    }

                </div>

            </div>
        </>
    )



}

export default AboutUs

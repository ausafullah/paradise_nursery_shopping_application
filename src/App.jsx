import { useState } from 'react';
import AboutUs from "./AboutUs.jsx";
import ProductList from "./ProductList.jsx";
import "./App.css";

function App() {

    const [ showProductListingPage, setShowProductListingPage ] = useState(false);

    return (
        <div className="app_layout">
            <div className="display_none">
                <h1>Welcome To Paradise Nursery</h1>
                <button id="button_get_started" onClick={ () => setShowProductListingPage(true) }>Get Started</button>
                { showProductListingPage ? <ProductList/> : "" }
            </div>
            <AboutUs/>
        </div>
    );
}

export default App;

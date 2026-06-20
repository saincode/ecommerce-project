import { useState, useEffect } from 'react';
import {Link, useNavigate} from 'react-router';
import './header.css';

export function Header({ cart, searchQuery, setSearchQuery }) {
    const [inputValue, setInputValue] = useState(searchQuery ?? '');
    const navigate = useNavigate();

    // Keep input value in sync when searchQuery changes externally
    // (e.g. when a category pill is clicked or cleared)
    useEffect(() => {
        setInputValue(searchQuery ?? '');
    }, [searchQuery]);

    let totalQuantity = 0;

    cart.forEach((cartItem) => {
        totalQuantity += cartItem.quantity;
    });

    const handleSearch = () => {
        if (setSearchQuery) {
            setSearchQuery(inputValue);
        } else {
            // If header is used outside shop page, navigate to shop with query
            navigate(`/shop?search=${encodeURIComponent(inputValue)}`);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };
    return(
        <div className="header">
            <div className="left-section">
                <Link to="/" className="header-link">
                <img className="logo"
                    src="images/logo-white.png" />
                <img className="mobile-logo"
                    src="images/mobile-logo-white.png" />
                </Link>
            </div>

            <div className="middle-section">
                <input
                    className="search-bar"
                    type="text"
                    placeholder="Search products or describe what you want..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                />

                <button className="search-button" onClick={handleSearch}>
                <img className="search-icon" src="images/icons/search-icon.png" />
                </button>
            </div>

            <div className="right-section">
                <Link className="orders-link header-link" to="/orders">

                <span className="orders-text">Orders</span>
                </Link>

                <Link className="cart-link header-link" to="/checkout">
                <img className="cart-icon" src="images/icons/cart-icon.png" />
                <div className="cart-quantity">{totalQuantity}</div>
                <div className="cart-text">Cart</div>
                </Link>
            </div>
            </div>
    );
}
import React, { useContext } from 'react';
import './Navbar.css';
import logo from '../Assets/logo.png';
import cart from '../Assets/cart.png';
import { Link } from 'react-router-dom';
import { ShopContext } from '../../Context/ShopContext';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = React.useState("Shop");
  const { getTotalCartItems } = useContext(ShopContext) || {};
  const totalCartItems =
    typeof getTotalCartItems === 'function' ? getTotalCartItems() : 0;

  return (
    <div className='navbar'>
      <div className='Nav_logo'>
        <img src={logo} alt="logo" />
        <ul className="nav-menu">
          <p>
            COMFORA
          </p>
          <li onClick={() => setMenuOpen("Shop")}>
            <Link style={{ textDecoration: 'none' }} to="/">Shop</Link>
            {menuOpen === "Shop" ? <hr /> : <></>}
          </li>
          <li onClick={() => setMenuOpen("New")}>
            <Link style={{ textDecoration: 'none' }} to="/new">New</Link>
            {menuOpen === "New" ? <hr /> : <></>}
          </li>
          <li onClick={() => setMenuOpen("Table")}>
            <Link style={{ textDecoration: 'none' }} to="/table">Table</Link>
            {menuOpen === "Table" ? <hr /> : <></>}
          </li>
          <li onClick={() => setMenuOpen("Chairs")}>
            <Link style={{ textDecoration: 'none' }} to="/chairs">Chairs</Link>
            {menuOpen === "Chairs" ? <hr /> : <></>}
          </li>
        </ul>
        <div className="nav-login-cart">
          <Link to="/Login"><button>Login</button></Link>
          <Link to="/Cart" className="nav-cart-link" aria-label="Cart">
            <img src={cart} alt="cart" />
            <span className="nav-cart-count">{totalCartItems}</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Navbar;

import { TiShoppingCart } from "react-icons/ti";
import{useState} from 'react';
import { Link } from 'react-router-dom';
import { useContext } from 'react'
import { ShopContext } from '../store/ShopContext'
import Logo from '../assets/Logo.webp';
function Header(){
    const[selectedTab,SetSelectedTab] = useState("Home");
    const {getTotalCartItems} = useContext(ShopContext);


    return   <header className="text-bg-dark fixed-top shadow">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container-fluid">
          {/* Logo */}
          <Link to="/" className="navbar-brand d-flex align-items-center">
            <img
              src={Logo}
              alt="Logo"
              className="img-fluid me-2"
              style={{ maxWidth: "45px" }}
            />
            <span className="fw-bold">MyShop</span>
          </Link>

          {/* Toggle Button (Hamburger) */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Collapsible Menu */}
          <div className="collapse navbar-collapse justify-content-between" id="navbarNav">
            {/* Nav Links */}
            <ul className="navbar-nav mb-2 mb-lg-0">
              <li className="nav-item" onClick={() => SetSelectedTab("Home")}>
                <Link
                  to="/"
                  className={`nav-link text-${selectedTab === "Home" ? "secondary" : "white"}`}
                >
                  Home
                </Link>
              </li>
              <li className="nav-item" onClick={() => SetSelectedTab("Men")}>
                <Link
                  to="/mens"
                  className={`nav-link text-${selectedTab === "Men" ? "secondary" : "white"}`}
                >
                  Men
                </Link>
              </li>
              <li className="nav-item" onClick={() => SetSelectedTab("Women")}>
                <Link
                  to="/womens"
                  className={`nav-link text-${selectedTab === "Women" ? "secondary" : "white"}`}
                >
                  Women
                </Link>
              </li>
              <li className="nav-item" onClick={() => SetSelectedTab("kids")}>
                <Link
                  to="/kids"
                  className={`nav-link text-${selectedTab === "kids" ? "secondary" : "white"}`}
                >
                  Kids
                </Link>
              </li>
            </ul>

            {/* Right-side Buttons */}
            <div className="d-flex align-items-center mt-2 mt-lg-0">
              <Link to="/login">
                <button type="button" className="btn btn-outline-light me-3">
                  Login
                </button>
              </Link>

              <Link to="/cart" className="position-relative">
                <TiShoppingCart size={32} style={{ color: "white" }} />
                {getTotalCartItems() > 0 && (
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                    {getTotalCartItems()}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  




}
export default Header;
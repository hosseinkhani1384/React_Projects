import "./Header.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from "react-router-dom";
import {useSelector} from "react-redux"
const CartIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    fill="currentColor"
    className="bi bi-cart"
    viewBox="0 0 16 16"
  >
    <path d="M0 1.5A.5.5 0 0 1 .5 1h1a.5.5 0 0 1 .485.379L2.89 5H14.5a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 1 13 14H4a.5.5 0 0 1-.491-.408L1.01 2H.5a.5.5 0 0 1-.5-.5zM3.14 6l1.25 6.5h7.22l1.25-6.5H3.14z"/>
    <path d="M5.5 16a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm6 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z"/>
  </svg>
);
export default function Header() {
  const count = useSelector((data) => data.countState.count);
  const Allprice = useSelector((data) => data.cardState).reduce(
    (acc, cur) => acc + Number(cur.price * cur.count),
    0
  );

  return (
    <nav className="nav">
      <div className="div-flex">
        <div style={{ display: "flex" }}>
          <div className="div-img"></div>
          <p className="logo-text">Simply Natural</p>
        </div>
        <ul className="nav-links">
          <li className="item"><Link to="/">Home</Link></li>
          <li className="item"><Link to="">About Us</Link></li>
          <li className="item"><Link to="">Contact Us</Link></li>
          <li style={{ position: "relative" }} className="item">
            <Link to="/store">
              <span className="Price-item">{Allprice.toFixed(2)}$</span> {CartIcon()}
            </Link>
            <span className="badge bg-danger cart-badge">{count}</span>
          </li>
        </ul>
      </div>

      {/* Hero Section */}
      <div className="hero-section">
        <p className="hero-subtitle">Best Quality Plants</p>
        <h1 className="hero-title">Amazing Variety <br /> Of Plants Starting <br /> Just $12</h1>
        <button className="shop-now-btn">SHOP NOW</button>
      </div>
    </nav>
  );
}


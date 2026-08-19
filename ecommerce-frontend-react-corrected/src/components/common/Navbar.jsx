import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext";
export default function Navbar() {
  const { user, logout, cartItems } = useApp(),
    navigate = useNavigate();
  return (
    <nav className="navbar navbar-expand-lg bg-dark navbar-dark sticky-top">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          ShopSphere
        </Link>
        <button
          className="navbar-toggler"
          data-bs-toggle="collapse"
          data-bs-target="#nav"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="nav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/products">
                Products
              </Link>
            </li>
            {user?.role === "USER" && (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/orders">
                    Orders
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/issues">
                    Issues
                  </Link>
                </li>
              </>
            )}
            {user?.role === "VENDOR" && (
              <li className="nav-item">
                <Link className="nav-link" to="/vendor/dashboard">
                  Vendor
                </Link>
              </li>
            )}
            {user?.role === "ADMIN" && (
              <li className="nav-item">
                <Link className="nav-link" to="/admin/dashboard">
                  Admin
                </Link>
              </li>
            )}
          </ul>
          <div className="d-flex gap-2 align-items-center">
            {user?.role === "USER" && (
              <Link className="btn btn-outline-light" to="/cart">
                Cart ({cartItems.length})
              </Link>
            )}
            {user ? (
              <>
                <Link className="btn btn-light" to="/profile">
                  {user.name}
                </Link>
                <button
                  className="btn btn-outline-light"
                  onClick={() => {
                    logout();
                    navigate("/");
                  }}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link className="btn btn-outline-light" to="/vendor/register">
                  Become a Vendor
                </Link>
                <Link className="btn btn-primary" to="/login">
                  Login
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

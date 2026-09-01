import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
    return (
        <nav className="navbar">
            <div className="navbar-container">

                {/* LOGO */}
                <Link to="/" className="logo">
                    Smart<span>Placement</span>
                </Link>


                {/* NAVIGATION LINKS */}
                <div className="nav-links">

                    <Link to="/">
                        Home
                    </Link>

                    <Link to="/jobs">
                        Jobs
                    </Link>

                    <a href="/#features">
                        Features
                    </a>

                    <a href="/#how-it-works">
                        How It Works
                    </a>

                    <a href="/#about">
                        About
                    </a>

                </div>


                {/* RIGHT SIDE */}
                <div className="nav-actions">

                    <Link
                        to="/login"
                        className="login-link"
                    >
                        Login
                    </Link>

                    <Link
                        to="/register"
                        className="nav-register"
                    >
                        Register
                    </Link>

                </div>

            </div>
        </nav>
    );
}

export default Navbar;
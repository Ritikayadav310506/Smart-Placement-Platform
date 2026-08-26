import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="footer">

            <div className="footer-container">

                <div className="footer-brand">

                    <Link to="/" className="logo">
                        Smart<span>Placement</span>
                    </Link>

                    <p>
                        Connecting students with the right
                        career opportunities.
                    </p>

                </div>


                <div className="footer-links">

                    <div>
                        <h4>Platform</h4>

                        <Link to="/">Home</Link>
                        <a href="#features">Features</a>
                        <a href="#how-it-works">
                            How It Works
                        </a>
                    </div>


                    <div>
                        <h4>Account</h4>

                        <Link to="/login">Login</Link>
                        <Link to="/register">Register</Link>
                    </div>

                </div>

            </div>


            <div className="footer-bottom">

                <p>
                    © 2026 Smart Placement Platform.
                    All rights reserved.
                </p>

            </div>

        </footer>
    );
}

export default Footer;
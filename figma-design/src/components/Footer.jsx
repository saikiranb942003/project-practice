import logoFigma from "../assets/images/logoFigma.png";
import Facebook from "../assets/images/Facebook.png";
import Instagram from "../assets/images/Instagram.png";
import Twitter from "../assets/images/Twitter.png";


function Footer() {
    return (
        <footer className="bg-light py-5">
            <div className="container">
                <div className="row">
                    <div className="col-md-6">
                        <div className="navbar-brand mb-3">
                            <img src={logoFigma} alt="logo" />
                            wow<span>VPNs</span>
                        </div>

                        <p className="text-muted">
                            LaslesVPN is a private virtual network with unique features and
                            high security.
                        </p>

                        <div className="d-flex gap-3 mb-3">
                            <img src={Facebook} alt="facebook" />
                            <img src={Instagram} alt="instagram" />
                            <img src={Twitter} alt="twitter" />
                        </div>

                        <p className="text-muted">©2020 LaslesVPN</p>
                    </div>

                    <div className="col-md-2 py-3">

                        <ul className="list-unstyled text-muted d-flex flex-column gap-3" >
                            <h6 className="fw-bold">Product</h6>
                            <li>Server</li>
                            <li>Countries</li>
                            <li>Download</li>
                            <li>Pricing</li>
                            <li>Locations</li>
                            <li>Blog</li>
                        </ul>
                    </div>

                    <div className="col-md-2 py-3">

                        <ul className="list-unstyled text-muted d-flex flex-column gap-3">
                            <h6 className="fw-bold">Engage</h6>
                            <li>LaslesVPN ?</li>
                            <li>FAQ</li>
                            <li>Tutorials</li>
                            <li>About Us</li>
                            <li>Privacy Policy</li>
                            <li>Terms of Service</li>
                        </ul>
                    </div>

                    <div className="col-md-2 py-3">

                        <ul className="list-unstyled text-muted d-flex flex-column gap-3">
                            <h6 className="fw-bold">Earn Money</h6>
                            <li>Affiliate</li>
                            <li>Become Partner</li>
                        </ul>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;

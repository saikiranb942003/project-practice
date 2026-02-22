import logoFigma from "../assets/images/logoFigma.png";
function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg navbar-light py-3">
            <div className="container">
                <a className="navbar-brand" href="#">
                    <img src={logoFigma} alt="logo" />
                    wow<span>VPNs</span>
                </a>

                <button className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#mainNav">

                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse  " id="mainNav">
                    <ul className="navbar-nav  mx-auto gap-4">
                        {["About", "Features", "Pricing", "Testimonials", "Help"].map(
                            (item) => (
                                <li className="nav-item" key={item}>
                                    {item}
                                </li>
                            )
                        )}

                    </ul>
                    <div className=" mt-3 d-flex gap-3 align-items-center">
                        <a href="#" className="nav-link fw-semibold">Sign In</a>
                        <button className="btn btn-outline-danger px-4 rounded-pill">Sign Up</button>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar;
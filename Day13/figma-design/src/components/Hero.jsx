import headerImage from "../assets/images/header-image.png";
function Hero() {
    return (
        <section className="py-md-5">
            <div className="container">
                <div className="row g-4 g-lg-5">
                    {/* <div className="col-12  col-md-6 header__title">
                        <h1 className="fw-bold mb-3">Want anything to be easy with <span className="fw-bold">LaslesVPN</span>.
                        </h1>
                        <p className="mb-4">Provide a network for all your needs with ease and fun using LaslesVPN discover
                            interesting
                            features from us.</p>
                        <button className="btn btn-danger btn-lg px-5 btn-shadow">Get Started</button>
                    </div> */}

                    <div class="col-12  col-md-6 header__title d-flex flex-column align-items-center justify-content-around">
                        <div class="d-flex flex-column align-items-start justify-content-evenly gap-lg-3">
                            <h1 class=" mb-3">Want anything to be easy with <span
                                class="fw-bold">LaslesVPN</span>.
                            </h1>
                            <p class="mb-4">Provide a network for all your needs with ease and fun using LaslesVPN
                                discover
                                interesting
                                features from us.</p>
                            <button class="btn btn-danger btn-lg px-5 btn-shadow">Get Started</button>
                        </div>
                    </div>

                    <img src={headerImage} alt="learning" className="col-12  col-md-6 mt-5 mt-md-" />

                </div>

            </div>
        </section>
    )
}

export default Hero;
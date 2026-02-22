import smallGreenTick from "../assets/images/small-green-tick.png";
import Free from "../assets/images/Free.png";
const plans = [
    {
        title: "Free Plan",
        price: "Free",
        features: [
            "Unlimited Bandwidth",
            "Encrypted Connection",
            "No Traffic Logs",
            "Works on All Devices",
        ],
    },
    {
        title: "Standard Plan",
        price: "$9 / mo",
        features: [
            "Unlimited Bandwidth",
            "Encrypted Connection",
            "No Traffic Logs",
            "Works on All Devices",
            "Connect Anywhere",
        ],
    },
    {
        title: "Premium Plan",
        price: "$12 / mo",
        features: [
            "Unlimited Bandwidth",
            "Encrypted Connection",
            "No Traffic Logs",
            "Works on All Devices",
            "Connect Anywhere",
            "Get New Features",
        ],
        active: true,
    }
];

function Pricing() {
    return (
        <section className="py-4 py-md-5 bg-light">
            <div className="container text-center py-5">
                <h2 class="fw-bold mb-3 text-center">Choose Your Plan</h2>
                <p class="text-muted mb-4 mb-md-5 pricing-para text-center mx-auto">Let's choose the package that is best for you and explore it happily
                    and
                    cheerfully.
                </p>

                <div className="row g-4 g-lg-5 ">
                    {plans.map((plan, index) => (
                        <div className="col-md-4" key={index}>
                            <div
                                className={`card pricing-card h-100 py-5 mx-auto rounded-3 ${plan.active ? "border border-danger border-2" : ""
                                    }`}
                            >

                                <div className="card-body d-flex flex-column align-items-center gap-3">
                                    <img src={Free} alt="" className="img-fluid"></img>

                                    <h5 className="fw-bold py-4">{plan.title}</h5>

                                    <ul className="list-unstyled d-flex flex-column gap-3">
                                        {
                                            plan.features.map((feature, i) => (
                                                <li key={i} className="d-flex gap-2 gap-lg-3">

                                                    <img src={smallGreenTick} alt="green-tick" />
                                                    <small class="text-muted">{feature}</small>

                                                </li>
                                            ))
                                        }
                                    </ul>

                                    <div className="mt-auto text-center">
                                        <h4 class="text-center ">{plan.price}</h4>

                                        <button
                                            className={`btn ${plan.active ? "btn-danger" : "btn-outline-danger"
                                                } rounded-pill px-5 mt-3`}

                                        >
                                            Select
                                        </button>

                                    </div>
                                </div>

                            </div>

                        </div>
                    ))}
                </div>

            </div>
        </section>
    )
}

export default Pricing;
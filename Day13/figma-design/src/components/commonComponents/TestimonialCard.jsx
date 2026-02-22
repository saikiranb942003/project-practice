import photo3 from "../../assets/images/photo3.png";
import stars from "../../assets/images/stars.png";

function TestimonialCard({ active }) {
    return (
        <div className={`card testimonial-card p-4 h-100 ${active ? "active" : ""}`}>
            <div className="d-flex justify-content-between align-items-center">
                <div className="d-flex align-items-center gap-3">
                    <img src={photo3} alt="user" className="rounded-circle" />
                    <div>
                        <h6 className="mb-0 fw-bold">Viezh Robert</h6>
                        <small className="text-muted">Warsaw, Poland</small>
                    </div>
                </div>
                <div>
                    <span>4.5</span>
                    <img src={stars} alt="stars" />
                </div>
            </div>

            <p className="mt-3 mb-0 text-start">
                “Wow... I am very happy to use this VPN, it turned out to be more than my
                expectations and
                so far there have been no problems. LaslesVPN always the best”.
            </p>
        </div>
    );
}

export default TestimonialCard;

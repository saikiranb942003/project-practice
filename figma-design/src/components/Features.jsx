import image2 from "../assets/images/image2.png";
import greenTick from "../assets/images/green-tick.png";

function Features() {
    return (
        <section class="py-5">
            <div class="container">
                <div class="row g-4">

                    <div class="col-md-6 mt-4">
                        <img src={image2} alt="learning" class="img-fluid" />
                    </div>


                    <div class="col-md-6 header__title d-flex flex-column justify-content-center">
                        <div>
                            <h1>We Provide Many Features You Can Use</h1>
                        </div>
                        <div>
                            <p class="text-muted">
                                You can explore the features that we provide with fun and have their own functions each
                                feature.
                            </p>
                        </div>
                        <ul class="list-unstyled d-flex flex-column gap-3">
                            <li>
                                <img src={greenTick} alt="green-tick" />
                                    <small class="text-muted">Powerfull online protection.</small>
                            </li>
                            <li class="">
                                <img src={greenTick} alt="green-tick" />
                                    <small class="text-muted">Internet without borders.</small>
                            </li>
                            <li>
                                <img src={greenTick} alt="green-tick" />
                                    <small class="text-muted">Supercharged VPN</small>
                            </li>
                            <li>
                                <img src={greenTick} alt="green-tick" />
                                    <small class="text-muted">No specific time limits.</small>
                            </li>
                        </ul>
                    </div>
                </div>

            </div>
        </section>
    )
}

export default Features;
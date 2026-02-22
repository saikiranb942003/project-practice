import worldMap from "../assets/images/world-map.png";
import reddit   from "../assets/images/reddit.png";
import discord   from "../assets/images/discord.png";
import spotify   from "../assets/images/spotify.png";

function Network() {
    return (
        <section class="py-5 bg-light">
            <div class="container text-center">
                <h2 class="fw-bold network-heading text-center mb-4">Huge Global Network of Fast VPN</h2>
                <p class="text-muted mb-5 network-para">See LaslesVPN everywhere to make it easier for you when you move locations.
                </p>
                <img src={worldMap} alt="world-map" class="img-fluid my-5" />
            </div>

            <div class="container">
                <div class="row text-center g-4">
                    <div class="col-md-4">
                        <img src={reddit} alt="" class="img-fluid" />
                    </div>
                    {/* <!-- <img src="./assets/images/netflix.png" alt=""> --> */}

                        {/* <!-- <img src="./assets/images/amazon.png" alt=""> --> */}
                            <div class="col-md-4">
                                <img src={discord} alt="" class="img-fluid" />
                            </div>
                            <div class="col-md-4">
                                <img src={spotify} alt="" class="img-fluid" />
                            </div>
                        </div>
                </div>
        </section>
    )
}

export default Network;
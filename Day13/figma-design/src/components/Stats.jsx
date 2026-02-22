import user from "../assets/images/user.png";
import location from "../assets/images/location.png";
import Server from "../assets/images/Server.png";



const stats = [
    { img: user, count: "90+", label: "Users" },
    { img: location, count: "30+", label: "Locations" },
    { img: Server, count: "50+", label: "Servers" },
];

function Stats() {
    return (
        // <section className="py-4 bg-white">
        //     <div className="container">
        //         <div className="card stats-card py-4">
        //             <div className="row text-center">
        //                 <div className="col-md-4 d-flex align-items-center justify-content-center gap-3 border-end">
        //                     {stats.map((item, index) => (
        //                         <div className="col-md-4" key={index}>
        //                             <img src={item.img} alt="" />
        //                             <h5 className="fw-bold">{item.count}</h5>
        //                             <p className="text-muted">{item.label}</p>
        //                         </div>

        //                     ))}
        //                 </div>

        //             </div>
        //         </div>
        //     </div>
        // </section>

        
        <section class="py-4 bg-white">
            <div class="container" >
                <div class="card py-4 bg-white rounded-2 stats-card">
                    <div class="row g-4 g-lg-5 text-center ">
                        <div class="col-md-4 d-flex align-items-center justify-content-center gap-3 border-end">
                            <img src={user} alt="user-icon" class="img-fluid" />
                                <div class="text-center">
                                    <h5 class="fw-semibold">90+</h5>
                                    <p class="text-muted">Users</p>
                                </div>
                        </div>
                        <div class="col-md-4 d-flex align-items-center justify-content-center gap-3 border-end">
                            <img src={location} alt="user-icon"/>
                                <div class="">
                                    <h5 class="fw-bold">30+</h5>
                                    <p class="text-muted">Users</p>
                                </div>
                        </div>
                        <div class="col-md-4 d-flex align-items-center justify-content-center gap-3">
                            <img src={Server} alt="user-icon" />
                                <div>
                                    <h5 class="fw-bold">50+</h5>
                                    <p class="text-muted">Users</p>
                                </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Stats;

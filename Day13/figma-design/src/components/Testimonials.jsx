import photo3 from "../assets/images/photo3.png";
import stars from "../assets/images/stars.png";
import RedVector from "../assets/images/RedVector.png";
import Vector from "../assets/images/Vector.png";
import TestimonialCard from "./commonComponents/TestimonialCard";
import { useEffect, useRef } from "react";

// function Testimonials() {
//     return (
//         <section className="py-5 mt-5">
//             <div className="container text-center">
//                 <div class="mx-auto testimonial-heading">
//                     <h2 class="fw-bold">
//                         Trusted by Thousands of Happy Customer
//                     </h2>
//                 </div>

//                 <div class="mx-auto testimonial-para">
//                     <p class="text-muted mt-3">
//                         These are the stories of our customers who have joined us with great pleasure when using this
//                         crazy feature.
//                     </p>
//                 </div>

//                 <div
//                     id="testimonialCarousel"
//                     className="carousel slide"
//                     data-bs-ride="carousel"
//                 >
//                     <div className="carousel-inner">
//                         <div className="carousel-item active">
//                             <div className="row g-4 justify-content-center">
//                                 {[1, 2, 3].map((item, index) => (
//                                     <div className="col-md-6 col-lg-4" key={item}>
//                                         <div class="card testimonial-card p-4 h-100">
//                                             <div class="d-flex justify-content-between align-items-center ">
//                                                 <div class="d-flex align-items-center gap-3 ">
//                                                     <img src={photo3} alt="user-image"
//                                                         class="rounded-circle" />
//                                                     <div class="">
//                                                         <h6 class="mb-0 fw-bold">Viezh Robert</h6>
//                                                         <small class="text-muted ">Warsaw, Poland</small>
//                                                     </div>
//                                                 </div>
//                                                 <div>
//                                                     <span>4.5</span>
//                                                     <span><img src={stars} alt="stars" /></span>
//                                                 </div>
//                                             </div>

//                                             <p class="mt-3 mb-0 text-start">
//                                                 “Wow... I am very happy to use this VPN, it turned out to be more than my
//                                                 expectations and
//                                                 so far there have been no problems. LaslesVPN always the best”.
//                                             </p>

//                                         </div>

//                                     </div>
//                                 ))}
//                             </div>
//                         </div>

//                         <div className="carousel-item">
//                             <div className="row g-4 justify-content-center">
//                                 {[1, 2, 3].map((item) => (
//                                     <div className="col-lg-4 col-md-6" key={item}>
//                                         <div class="card testimonial-card p-4 h-100">
//                                             <div class="d-flex justify-content-between align-items-center ">
//                                                 <div class="d-flex align-items-center gap-3 ">
//                                                     <img src={photo3} alt="user-image"
//                                                         class="rounded-circle" />
//                                                     <div class="">
//                                                         <h6 class="mb-0 fw-bold">Viezh Robert</h6>
//                                                         <small class="text-muted ">Warsaw, Poland</small>
//                                                     </div>
//                                                 </div>
//                                                 <div>
//                                                     <span>4.5</span>
//                                                     <span><img src={stars} alt="stars" /></span>
//                                                 </div>
//                                             </div>

//                                             <p class="mt-3 mb-0 text-start">
//                                                 “Wow... I am very happy to use this VPN, it turned out to be more than my
//                                                 expectations and
//                                                 so far there have been no problems. LaslesVPN always the best”.
//                                             </p>

//                                         </div>

//                                     </div>
//                                 ))}
//                             </div>
//                         </div>

//                     </div>

//                     <div class="testimonial-controls d-flex justify-content-between align-items-center mt-5">


//                         <div class=" testimonial-dots">
//                             <button type="button" data-bs-target="#testimonialCarousel" data-bs-slide-to="0"
//                                 class="dot active"></button>
//                             <button type="button" data-bs-target="#testimonialCarousel" data-bs-slide-to="1" class="dot"></button>
//                             <button data-bs-target="#testimonialCarousel" data-bs-slide-to="2" class="dot"></button>
//                             <button data-bs-target="#testimonialCarousel" data-bs-slide-to="3" class="dot"></button>
//                         </div>


//                         <div class="testimonial-arrows d-flex gap-3">
//                             <button class="carousel-control-prev" data-bs-target="#testimonialCarousel"
//                                 data-bs-slide="prev">
//                                 {/* <!-- <span class="carousel-control-prev-icon"></span> --> */}
//                                 <img src={RedVector} alt="" class="" />
//                             </button>
//                             <button class="carousel-control-next" data-bs-target="#testimonialCarousel"
//                                 data-bs-slide="next">
//                                 {/* <!-- <span class="carousel-control-next-icon"></span> --> */}
//                                 <img src={Vector} alt="" />
//                             </button>
//                         </div>

//                     </div>

//                 </div>
//             </div>
//         </section>
//     );
// } 


function Testimonials() {
    const carouselRef = useRef(null);

    useEffect(() => {
        const carousel = carouselRef.current;

        if (!carousel) return;

        const handleSlide = (event) => {
            const dots = document.querySelectorAll(".testimonial-dots .dot");

            dots.forEach((dot) => dot.classList.remove("active"));

            if (dots[event.to]) {
                dots[event.to].classList.add("active");
            }

        }

        carousel.addEventListener("slid.bs.carousel", handleSlide);

        return () => {
            carousel.removeEventListener("slid.bs.carousel", handleSlide);

        }
    }, []);

    return (
        <section className="py-5 mt-5">

            <div className="container text-center">

                <div className="mx-auto testimonial-heading">
                    <h2 className="fw-bold">
                        Trusted by Thousands of Happy Customer
                    </h2>
                </div>

                <div className="mx-auto testimonial-para mb-5" >
                    <p className="text-muted mt-3">
                        These are the stories of our customers who have joined us with great pleasure when using this
                        crazy feature.
                    </p>
                </div>

                <div
                    id="testimonialCarousel"
                    className="carousel slide"
                    data-bs-ride="carousel"
                    ref={carouselRef}
                >
                    <div className="carousel-inner">

                        {/* SLIDE 1 */}
                        <div className="carousel-item active">
                            <div className="row g-4 justify-content-center">

                                <div className="col-12 col-md-6 col-lg-4">
                                    <TestimonialCard active />
                                </div>


                                <div className="col-lg-4 d-none d-lg-block">
                                    <TestimonialCard />
                                </div>


                                <div className="col-lg-4 d-none d-lg-block">
                                    <TestimonialCard />
                                </div>

                            </div>
                        </div>

                        {/* SLIDE 2 */}
                        <div className="carousel-item">
                            <div className="row g-4 justify-content-center">

                                <div className="col-12 col-md-6 col-lg-4">
                                    <TestimonialCard active />
                                </div>

                                <div className="col-lg-4 d-none d-lg-block">
                                    <TestimonialCard />
                                </div>

                                <div className="col-lg-4 d-none d-lg-block">
                                    <TestimonialCard />
                                </div>

                            </div>
                        </div>

                        <div className="carousel-item">
                            <div className="row g-4 justify-content-center">

                                <div className="col-12 col-md-6 col-lg-4">
                                    <TestimonialCard active />
                                </div>

                                <div className="col-lg-4 d-none d-lg-block">
                                    <TestimonialCard />
                                </div>

                                <div className="col-lg-4 d-none d-lg-block">
                                    <TestimonialCard />
                                </div>

                            </div>
                        </div> 

                        <div className="carousel-item">
                            <div className="row g-4 justify-content-center">

                                <div className="col-12 col-md-6 col-lg-4">
                                    <TestimonialCard active />
                                </div>

                                <div className="col-lg-4 d-none d-lg-block">
                                    <TestimonialCard />
                                </div>

                                <div className="col-lg-4 d-none d-lg-block">
                                    <TestimonialCard />
                                </div>

                            </div>
                        </div>

                    </div>




                    <div class="testimonial-controls d-flex justify-content-between align-items-center mt-5">


                        <div class="testimonial-dots">
                            <button type="button" data-bs-target="#testimonialCarousel" data-bs-slide-to="0"
                                class="dot active"></button>
                            <button type="button" data-bs-target="#testimonialCarousel" data-bs-slide-to="1" class="dot"></button>
                            <button data-bs-target="#testimonialCarousel" data-bs-slide-to="2" class="dot"></button>
                            <button data-bs-target="#testimonialCarousel" data-bs-slide-to="3" class="dot"></button>
                        </div>


                        <div class="testimonial-arrows d-flex gap-3">
                            <button class="carousel-control-prev" data-bs-target="#testimonialCarousel"
                                data-bs-slide="prev">
                                {/* <!-- <span class="carousel-control-prev-icon"></span> --> */}
                                <img src={RedVector} alt="" class="" />
                            </button>
                            <button class="carousel-control-next" data-bs-target="#testimonialCarousel"
                                data-bs-slide="next">
                                {/* <!-- <span class="carousel-control-next-icon"></span> --> */}
                                <img src={Vector} alt="" />
                            </button>
                        </div>

                    </div>

                </div>
            </div>
        </section>

    );
}

export default Testimonials;
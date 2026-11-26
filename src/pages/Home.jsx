
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import Hero from "../components/Hero";
import Products from "../components/Products";
import Testimonials from "../components/Testimonials";

import "./Home.css";

const homeServices = [
    {
        title: "Residential Construction",
        image: "/rr.avif",
        description: "Construction solutions for residential spaces and homes.",
        path: "/services/residential",
    },
    {
        title: "Commercial Construction",
        image: "/com.jpg",
        description: "Practical solutions for offices, showrooms and commercial spaces.",
        path: "/services/commercial",
    },
    {
        title: "Industrial Construction",
        image: "/inds.jpg",
        description: "Building solutions for industrial facilities and warehouses.",
        path: "/services/industrial",
    },
];

const homeProjects = [
    {
        title: "Residential Projects",
        image: "/proj1.webp",
        path: "/projects/residential",
    },
    {
        title: "Commercial Projects",
        image: "/proj3.webp",
        path: "/projects/commercial",
    },
    {
        title: "Industrial Projects",
        image: "/proj2.webp",
        path: "/projects/industrial",
    },
];

function Home() {
    const servicesTrackRef = useRef(null);

    // Mobile services auto carousel
    useEffect(() => {
        const track = servicesTrackRef.current;

        if (!track) return;

        const mobileQuery = window.matchMedia("(max-width: 700px)");
        const reducedMotionQuery = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        if (!mobileQuery.matches || reducedMotionQuery.matches) return;

        const interval = window.setInterval(() => {
            const cards = Array.from(
                track.querySelectorAll(".home-preview-card")
            );

            if (cards.length < 2) return;

            const trackLeft = track.getBoundingClientRect().left;

            let currentIndex = 0;
            let smallestDistance = Infinity;

            cards.forEach((card, index) => {
                const distance = Math.abs(
                    card.getBoundingClientRect().left - trackLeft
                );

                if (distance < smallestDistance) {
                    smallestDistance = distance;
                    currentIndex = index;
                }
            });

            const nextIndex = (currentIndex + 1) % cards.length;

            track.scrollTo({
                left: cards[nextIndex].offsetLeft - cards[0].offsetLeft,
                behavior: "smooth",
            });
        }, 3500);

        return () => window.clearInterval(interval);
    }, []);

    return (
        <main className="home-page">
            <Hero />

            {/* PRODUCTS */}
            <Products />


            {/* ABOUT PREVIEW */}
            <section className="home-about-preview">

                <div className="home-section-heading home-about-heading">
                    <span className="home-section-label">GET TO KNOW US</span>
                    <h2>ABOUT US</h2>
                    <p>
                        Discover MUSHAD Construction & Hardware Store,
                        our commitment to quality and dependable building solutions.
                    </p>
                </div>

                <div className="home-about-layout">
                    <div className="home-about-image">
                        <div
                            className="home-about-mushad-word"
                            role="img"
                            aria-label="MUSHAD"
                        >
                            MUSHAD
                        </div>
                    </div>

                    <div className="home-about-content">
                        <span className="home-section-label">
                            WHO WE ARE
                        </span>

                        <h2>
                            Built on Trust.
                            <strong>Driven by Quality.</strong>
                        </h2>

                        <p>
                            MUSHAD Construction & Hardware Store is committed
                            to providing dependable construction materials,
                            quality-focused product options and helpful
                            customer assistance for your building requirements.
                        </p>

                        <Link to="/about" className="home-preview-button">
                            Explore More
                            <ArrowRight size={17} />
                        </Link>
                    </div>
                </div>
            </section>


            {/* SERVICES PREVIEW */}
            <section className="home-preview-section home-services-preview">

                {/* PREMIUM SERVICES BANNER */}
                <div className="home-section-heading home-services-heading">
                    <span className="home-section-label">WHAT WE DO</span>
                    <h2>OUR SERVICES</h2>
                    <p>
                        Discover construction solutions for residential,
                        commercial and industrial requirements.
                    </p>
                </div>

                {/* SERVICES CARDS */}
                <div
                    className="home-preview-grid home-services-track"
                    ref={servicesTrackRef}
                >
                    {homeServices.map((service) => (
                        <article
                            className="home-preview-card"
                            key={service.path}
                        >
                            <Link
                                to={service.path}
                                className="home-preview-card-image"
                            >
                                <img
                                    src={service.image}
                                    alt={service.title}
                                    loading="lazy"
                                />
                            </Link>

                            <div className="home-preview-card-content">
                                <h3>{service.title}</h3>

                                <p>{service.description}</p>

                                <Link
                                    to={service.path}
                                    className="home-card-link"
                                >
                                    Discover More
                                    <ArrowRight size={15} />
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="home-preview-action">
                    <Link to="/services" className="home-preview-button">
                        Explore All Services
                        <ArrowRight size={17} />
                    </Link>
                </div>
            </section>

            {/* PROJECTS PREVIEW */}
            <section className="home-preview-section home-projects-preview">
                <div className="home-section-heading">
                    <span className="home-section-label">
                        WHAT WE WORK
                    </span>

                    <h2>
                        OUR PROJECTS
                    </h2>

                    <p>
                        Explore our project categories and discover the
                        different building requirements we work around.
                    </p>
                </div>

                <div className="home-preview-grid home-projects-track">
                    {homeProjects.map((project) => (
                        <article
                            className="home-preview-card"
                            key={project.path}
                        >
                            <Link
                                to={project.path}
                                className="home-preview-card-image"
                            >
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    loading="lazy"
                                />
                            </Link>

                            <div className="home-preview-card-content">
                                <h3>{project.title}</h3>

                                <Link
                                    to={project.path}
                                    className="home-card-link"
                                >
                                    Explore Projects
                                    <ArrowRight size={15} />
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="home-preview-action">
                    <Link to="/projects" className="home-preview-button">
                        Explore All Projects
                        <ArrowRight size={17} />
                    </Link>
                </div>
            </section>

            <Testimonials />
        </main>
    );
}

export default Home;
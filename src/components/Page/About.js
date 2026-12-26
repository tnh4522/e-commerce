import { Link } from "react-router-dom";
import backgroundPattern from '../../images/background-pattern.jpg';

function About() {
    return (
        <div>
            <section className="py-5 mb-5" style={{ background: `url(${backgroundPattern})` }}>
                <div className="container-fluid">
                    <div className="d-flex justify-content-between">
                        <h1 className="page-title pb-2">About Us</h1>
                        <nav className="breadcrumb fs-6">
                            <Link className="breadcrumb-item nav-link" to="/">Home</Link>
                            <Link className="breadcrumb-item nav-link" to="/shop">Shop</Link>
                            <span className="breadcrumb-item active" aria-current="page">About</span>
                        </nav>
                    </div>
                </div>
            </section>
            <section className="company-detail py-4">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-md-12">
                            <blockquote>
                                "FoodMart is committed to bringing the freshest, safest, and most nutritious organic groceries from certified sustainable farms straight to your family table every day."
                            </blockquote>
                            <p>
                                <strong>Rooted in a passion for nature and clean agriculture:</strong> Founded with the mission of connecting mindful shoppers with USDA Organic and GlobalGAP certified farms, FoodMart is proud to be a trusted everyday destination for thousands of health-conscious households.
                            </p>
                            <p>
                                Every fruit, vegetable, cut of seafood, dairy bottle, and artisanal snack in our marketplace undergoes strict quality assurance—from chemical-free cultivation and daily morning harvesting to eco-friendly packaging and fast cold-chain delivery.
                            </p>
                        </div>
                    </div>
                    <h2 className="mt-5 mb-4">FoodMart Core Values</h2>
                    <div className="row g-4">
                        <div className="col-md-4">
                            <div className="card h-100 p-4 border-0 shadow-sm rounded-4">
                                <h4 className="text-primary mb-3">100% Natural Origin</h4>
                                <p className="text-muted">
                                    We guarantee full traceability on all fresh produce—harvested daily with zero artificial preservatives or harmful chemical residues.
                                </p>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="card h-100 p-4 border-0 shadow-sm rounded-4">
                                <h4 className="text-primary mb-3">Premium Quality</h4>
                                <p className="text-muted">
                                    Partnering with trusted brands including Organic Valley, Amber Jar, Sunstar, and Heinz to deliver clean, delicious groceries every time.
                                </p>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="card h-100 p-4 border-0 shadow-sm rounded-4">
                                <h4 className="text-primary mb-3">Dedicated Service</h4>
                                <p className="text-muted">
                                    Same-day express delivery, hassle-free freshness replacements, and 24/7 customer support so you can shop with complete peace of mind.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default About;

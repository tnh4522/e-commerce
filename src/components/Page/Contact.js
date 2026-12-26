import backgroundPattern from '../../images/background-pattern.jpg';
import { Link } from 'react-router-dom';

function Contact() {
    return (
        <div>
            <section className="py-5 mb-5" style={{ background: `url(${backgroundPattern})` }}>
                <div className="container-fluid">
                    <div className="d-flex justify-content-between">
                        <h1 className="page-title pb-2">Contact Us</h1>
                        <nav className="breadcrumb fs-6">
                            <Link className="breadcrumb-item nav-link" to="/">Home</Link>
                            <Link className="breadcrumb-item nav-link" to="/shop">Pages</Link>
                            <span className="breadcrumb-item active" aria-current="page">Contact</span>
                        </nav>
                    </div>
                </div>
            </section>
            <section className="contact-us py-5">
                <div className="container-fluid">
                    <div className="row">
                        <div className="contact-info col-lg-6 pb-3">
                            <p className="fs-5 text-muted mb-4">The FoodMart team is always ready to hear your feedback and answer your questions as quickly as possible.</p>
                            <div className="page-content d-flex flex-wrap">
                                <div className="col-lg-6 col-sm-12">
                                    <div className="content-box text-dark pe-4 mb-5">
                                        <h3 className="card-title fw-bold">San Francisco HQ</h3>
                                        <div className="contact-address pt-3">
                                            <p>123 Market Street, Suite 400, San Francisco, CA 94105</p>
                                        </div>
                                        <div className="contact-number">
                                            <p>
                                                <a href="tel:+14155550148">Hotline: +1 (415) 555-0148</a>
                                            </p>
                                            <p>
                                                <a href="tel:+14155550199">Mobile: +1 (415) 555-0199</a>
                                            </p>
                                        </div>
                                        <div className="email-address">
                                            <p>
                                                <a href="mailto:support@foodmart.com">support@foodmart.com</a>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-6 col-sm-12">
                                    <div className="content-box">
                                        <h3 className="card-title fw-bold">Seattle Branch</h3>
                                        <div className="contact-address pt-3">
                                            <p>789 Oak Avenue, Suite 210, Seattle, WA 98101</p>
                                        </div>
                                        <div className="contact-number">
                                            <p>
                                                <a href="tel:+12065550164">Hotline: +1 (206) 555-0164</a>
                                            </p>
                                            <p>
                                                <a href="tel:+12065550188">Mobile: +1 (206) 555-0188</a>
                                            </p>
                                        </div>
                                        <div className="email-address">
                                            <p>
                                                <a href="mailto:seattle@foodmart.com">seattle@foodmart.com</a>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="inquiry-item col-lg-6">
                            <div className="bg-light p-5 rounded-5">
                                <h2 className="display-7 text-dark">Got Any Questions?</h2>
                                <p>Fill out the form below and our support team will respond within 24 business hours.</p>
                                <form id="form" className="form-group flex-wrap" onSubmit={(event) => { event.preventDefault(); alert('Thank you for reaching out! We will get back to you shortly.'); }}>
                                    <div className="form-input col-lg-12 d-flex mb-3">
                                        <input type="text" name="name" placeholder="Full Name *" className="form-control ps-3 me-3" required />
                                        <input type="email" name="email" placeholder="Email Address *" className="form-control ps-3" required />
                                    </div>
                                    <div className="col-lg-12 mb-3">
                                        <input type="tel" name="phone" placeholder="Phone Number *" className="form-control ps-3" required />
                                    </div>
                                    <div className="col-lg-12 mb-3">
                                        <input type="text" name="subject" placeholder="Subject *" className="form-control ps-3" required />
                                    </div>
                                    <div className="col-lg-12 mb-3">
                                        <textarea placeholder="Write your message here..." className="form-control ps-3" style={{ height: '150px' }} required defaultValue={""} />
                                    </div>
                                    <div className="d-grid">
                                        <button type="submit" className="btn btn-primary btn-lg text-uppercase btn-rounded-none">Send Message</button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
export default Contact;

import { Link } from "react-router-dom";
import RecentBlog from "../HomePage/RecentBlog";

function SingleBlog() {
    function handleSubmitComment(e) {
        e.preventDefault();
        alert('Thank you for your comment! Your submission will appear after moderation.');
        e.target.reset();
    }

    return (
        <div>
            <section className="py-5 bg-light">
                <div className="container">
                    <div className="mt-4">
                        <div className="post-meta mb-2">
                            <span className="badge bg-success me-2">Culinary Guide</span>
                            <span className="text-muted small">Updated: October 20, 2026</span>
                        </div>
                        <h1 className="page-title fw-bold text-dark">
                            How to Choose Organic Produce and Keep Your Vegetables Crisp and Fresh
                        </h1>
                    </div>
                </div>
            </section>

            <div className="py-5">
                <div className="container">
                    <div className="row justify-content-center">
                        <main className="col-lg-10 post-grid">
                            <article className="post-item">
                                <div className="post-content">
                                    <div className="post-thumbnail mb-4 text-center">
                                        <img
                                            src={require('../../images/banner-image-1.jpg')}
                                            alt="Fresh Organic Produce from FoodMart"
                                            className="img-fluid rounded-4 shadow-sm w-100"
                                            style={{ maxHeight: '480px', objectFit: 'cover' }}
                                        />
                                    </div>
                                    <div className="post-description py-3 line-height-lg text-secondary">
                                        <p className="lead fw-semibold text-dark">
                                            Selecting fresh, safe ingredients for family meals is a top priority for every modern home cook. Organic produce not only supplies essential vitamins and minerals, but also supports digestive wellness and natural immunity.
                                        </p>
                                        <p>
                                            Whether you shop at your local farmers market or order online, knowing a few practical quality cues makes it easy to identify certified organic and GlobalGAP-standard produce. Explore FoodMart's essential guide to choosing and storing fresh vegetables!
                                        </p>
                                        <blockquote className="p-4 bg-light rounded-3 border-start border-4 border-success fst-italic text-dark my-4">
                                            “Great health begins with clean ingredients. Every memorable meal starts with thoughtfully harvested, certified organic produce.”
                                        </blockquote>

                                        <h3 className="fw-bold text-dark mt-4 mb-3">1. Golden Rules for Selecting Fresh Produce</h3>
                                        <ul className="list-unstyled ps-3">
                                            <li className="mb-2 d-flex align-items-start">
                                                <i className="fa-solid fa-circle-check text-success me-2 mt-1"></i>
                                                <span><strong>Natural Color:</strong> Choose fruits and vegetables with vibrant yet natural tones rather than artificially glossy surfaces or oversized shapes.</span>
                                            </li>
                                            <li className="mb-2 d-flex align-items-start">
                                                <i className="fa-solid fa-circle-check text-success me-2 mt-1"></i>
                                                <span><strong>Crisp, Intact Stems:</strong> Look for green, firm stems attached cleanly to the fruit, avoiding bruised spots or darkened ends.</span>
                                            </li>
                                            <li className="mb-2 d-flex align-items-start">
                                                <i className="fa-solid fa-circle-check text-success me-2 mt-1"></i>
                                                <span><strong>Fresh Aroma:</strong> Clean organic produce carries a mild, crisp botanical scent free of chemical or stale odors.</span>
                                            </li>
                                        </ul>

                                        <div className="my-4 text-center">
                                            <img
                                                src={require('../../images/banner-image-2.jpg')}
                                                className="img-fluid rounded-4 shadow-sm w-100"
                                                alt="Proper vegetable storage tips"
                                                style={{ maxHeight: '400px', objectFit: 'cover' }}
                                            />
                                        </div>

                                        <h3 className="fw-bold text-dark mt-4 mb-3">2. Storage Methods to Lock in Nutrients</h3>
                                        <p>
                                            Many shoppers wash vegetables immediately after bringing them home, but trapped moisture can cause greens to wilt faster. Instead, trim away wilted leaves, let produce dry completely, and wrap loosely in breathable paper or reusable produce bags before chilling at 4°C - 8°C.
                                        </p>
                                        <p>
                                            Root vegetables and alliums such as potatoes, onions, and garlic stay freshest in a cool, dark, well-ventilated pantry away from direct sunlight to prevent premature sprouting.
                                        </p>

                                        <div className="post-tags mt-4 pt-3 border-top">
                                            <div className="d-flex flex-wrap align-items-center gap-2">
                                                <span className="fw-bold text-dark me-2">Tags:</span>
                                                <Link to="/blog" className="badge bg-light text-dark border text-decoration-none py-2 px-3">Kitchen Tips</Link>
                                                <Link to="/blog" className="badge bg-light text-dark border text-decoration-none py-2 px-3">Organic Produce</Link>
                                                <Link to="/blog" className="badge bg-light text-dark border text-decoration-none py-2 px-3">Healthy Living</Link>
                                                <Link to="/blog" className="badge bg-light text-dark border text-decoration-none py-2 px-3">FoodMart</Link>
                                            </div>
                                        </div>
                                    </div>

                                    <div id="single-post-navigation" className="my-5 p-4 bg-light rounded-4">
                                        <div className="row g-3">
                                            <div className="col-sm-6 border-end-sm">
                                                <Link to="/blog" className="text-decoration-none">
                                                    <span className="text-muted small d-block mb-1">
                                                        <i className="fa-solid fa-arrow-left me-1"></i> Previous Post
                                                    </span>
                                                    <h6 className="text-dark fw-bold mb-0">Refreshing Hass Avocado Salad with Vinaigrette</h6>
                                                </Link>
                                            </div>
                                            <div className="col-sm-6 text-sm-end">
                                                <Link to="/blog" className="text-decoration-none">
                                                    <span className="text-muted small d-block mb-1">
                                                        Next Post <i className="fa-solid fa-arrow-right ms-1"></i>
                                                    </span>
                                                    <h6 className="text-dark fw-bold mb-0">Top 10 Immunity-Boosting Organic Fruits</h6>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </article>

                            <section id="post-comment" className="border-top pt-4">
                                <h3 className="fw-bold text-dark mb-4">
                                    <i className="fa-regular fa-comments me-2 text-primary"></i>
                                    Reader Comments (3)
                                </h3>

                                <div className="comment-list mb-5">
                                    <div className="d-flex gap-3 mb-4 pb-3 border-bottom">
                                        <div className="rounded-circle bg-success text-white d-flex align-items-center justify-content-center fw-bold" style={{ width: '48px', height: '48px', flexShrink: 0 }}>
                                            DM
                                        </div>
                                        <div>
                                            <div className="d-flex align-items-center gap-2 mb-1">
                                                <h6 className="fw-bold mb-0 text-dark">Daniel Miller</h6>
                                                <small className="text-muted">• 2 days ago</small>
                                            </div>
                                            <p className="text-secondary small mb-0">
                                                Super helpful guide! My family switched to FoodMart's organic produce three months ago and you can really taste the difference in freshness.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="d-flex gap-3 mb-4 pb-3 border-bottom">
                                        <div className="rounded-circle bg-warning text-dark d-flex align-items-center justify-content-center fw-bold" style={{ width: '48px', height: '48px', flexShrink: 0 }}>
                                            SL
                                        </div>
                                        <div>
                                            <div className="d-flex align-items-center gap-2 mb-1">
                                                <h6 className="fw-bold mb-0 text-dark">Sophia Lee</h6>
                                                <small className="text-muted">• 5 days ago</small>
                                            </div>
                                            <p className="text-secondary small mb-0">
                                                Thank you for the breathable paper storage tip! My lettuce stayed crisp in the fridge for an entire week without wilting.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="d-flex gap-3 mb-4 pb-3 border-bottom">
                                        <div className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center fw-bold" style={{ width: '48px', height: '48px', flexShrink: 0 }}>
                                            JW
                                        </div>
                                        <div>
                                            <div className="d-flex align-items-center gap-2 mb-1">
                                                <h6 className="fw-bold mb-0 text-dark">James Wilson</h6>
                                                <small className="text-muted">• 1 week ago</small>
                                            </div>
                                            <p className="text-secondary small mb-0">
                                                Lightning-fast delivery and thoughtful eco-friendly packaging. Really impressed with the quality and service.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="card shadow-sm border-0 rounded-4 bg-light p-4">
                                    <h4 className="fw-bold text-dark mb-2">Leave a Comment</h4>
                                    <p className="text-muted small mb-4">
                                        Your email address will not be published. Required fields are marked <span className="text-danger">*</span>
                                    </p>
                                    <form onSubmit={handleSubmitComment}>
                                        <div className="row g-3">
                                            <div className="col-12">
                                                <textarea
                                                    className="form-control"
                                                    rows="4"
                                                    placeholder="Share your thoughts or questions here... *"
                                                    required
                                                ></textarea>
                                            </div>
                                            <div className="col-md-6">
                                                <input
                                                    className="form-control"
                                                    type="text"
                                                    placeholder="Your Full Name *"
                                                    required
                                                />
                                            </div>
                                            <div className="col-md-6">
                                                <input
                                                    className="form-control"
                                                    type="email"
                                                    placeholder="Your Email Address *"
                                                    required
                                                />
                                            </div>
                                            <div className="col-12">
                                                <div className="form-check">
                                                    <input type="checkbox" className="form-check-input" id="save-info" defaultChecked />
                                                    <label className="form-check-label small text-muted" htmlFor="save-info">
                                                        Save my name and email in this browser for the next time I comment.
                                                    </label>
                                                </div>
                                            </div>
                                            <div className="col-12">
                                                <button className="btn btn-primary px-4 py-2" type="submit">
                                                    Post Comment
                                                </button>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            </section>
                        </main>
                    </div>
                </div>
            </div>

            <RecentBlog />
        </div>
    );
}

export default SingleBlog;

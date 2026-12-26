import { getProductDescription, getProductName } from "../utils/productUtils";

function ProductInfo({ product }) {
    const description = getProductDescription(product);
    const title = getProductName(product);

    return (
        <section className="product-info-tabs py-5 bg-light-subtle border-top border-bottom">
            <div className="container-fluid px-4">
                <div className="row">
                    <div className="d-flex flex-column flex-md-row align-items-start gap-4">
                        <div className="nav flex-row flex-wrap flex-md-column nav-pills me-md-3 col-lg-3 bg-white p-3 rounded-4 shadow-sm" id="v-pills-tab" role="tablist" aria-orientation="vertical">
                            <button className="nav-link text-start active py-3 fw-semibold" id="v-pills-description-tab" data-bs-toggle="pill" data-bs-target="#v-pills-description" type="button" role="tab" aria-controls="v-pills-description" aria-selected="true">
                                <i className="fa-solid fa-file-lines me-2 text-primary"></i>
                                Description
                            </button>
                            <button className="nav-link text-start py-3 fw-semibold" id="v-pills-additional-tab" data-bs-toggle="pill" data-bs-target="#v-pills-additional" type="button" role="tab" aria-controls="v-pills-additional" aria-selected="false">
                                <i className="fa-solid fa-list-check me-2 text-success"></i>
                                Specifications &amp; Origin
                            </button>
                            <button className="nav-link text-start py-3 fw-semibold" id="v-pills-reviews-tab" data-bs-toggle="pill" data-bs-target="#v-pills-reviews" type="button" role="tab" aria-controls="v-pills-reviews" aria-selected="false">
                                <i className="fa-solid fa-star me-2 text-warning"></i>
                                Customer Reviews ({product?.reviewsCount || 128})
                            </button>
                        </div>

                        <div className="tab-content flex-grow-1 bg-white p-4 p-md-5 rounded-4 shadow-sm" id="v-pills-tabContent">
                            {/* Tab 1: Detailed Description */}
                            <div className="tab-pane fade show active" id="v-pills-description" role="tabpanel" aria-labelledby="v-pills-description-tab" tabIndex={0}>
                                <h4 className="fw-bold text-dark mb-3">{title}</h4>
                                <p className="text-secondary lead fs-6 mb-4">{description}</p>
                                
                                <h5 className="fw-bold text-dark mt-4 mb-3">Product Highlights</h5>
                                <ul className="list-unstyled ps-0">
                                    <li className="py-2 d-flex align-items-start">
                                        <i className="fa-solid fa-circle-check text-success me-2 mt-1"></i>
                                        <span><strong>100% Certified Fresh Produce:</strong> Cultivated using sustainable organic farming practices without synthetic fertilizers or chemical growth regulators.</span>
                                    </li>
                                    <li className="py-2 d-flex align-items-start">
                                        <i className="fa-solid fa-circle-check text-success me-2 mt-1"></i>
                                        <span><strong>Harvested &amp; Delivered Daily:</strong> Picked fresh at dawn and transported directly to FoodMart distribution hubs to preserve crisp natural flavor.</span>
                                    </li>
                                    <li className="py-2 d-flex align-items-start">
                                        <i className="fa-solid fa-circle-check text-success me-2 mt-1"></i>
                                        <span><strong>Export-Grade Eco Packaging:</strong> Packed in breathable, environmentally friendly containers that maintain optimal freshness and nutrition.</span>
                                    </li>
                                </ul>

                                <h5 className="fw-bold text-dark mt-4 mb-2">Storage &amp; Serving Instructions</h5>
                                <p className="text-secondary">
                                    {product?.storage || 'Keep refrigerated at 4°C - 8°C in the crisper drawer. Rinse gently with cool water before preparing or serving.'}
                                </p>
                            </div>

                            {/* Tab 2: Specifications & Origin */}
                            <div className="tab-pane fade" id="v-pills-additional" role="tabpanel" aria-labelledby="v-pills-additional-tab" tabIndex={0}>
                                <h4 className="fw-bold text-dark mb-4">Product Specifications &amp; Quality Standards</h4>
                                
                                <div className="table-responsive">
                                    <table className="table table-bordered align-middle">
                                        <tbody>
                                            <tr>
                                                <th className="bg-light text-muted w-25">Origin</th>
                                                <td className="fw-medium text-dark">{product?.origin || 'Green Valley Certified Organic Farm, California, USA'}</td>
                                            </tr>
                                            <tr>
                                                <th className="bg-light text-muted">Package Weight</th>
                                                <td className="fw-medium text-dark">{product?.weight || 'Standard 500g Pack'}</td>
                                            </tr>
                                            <tr>
                                                <th className="bg-light text-muted">Certification</th>
                                                <td>
                                                    <span className="badge bg-success-subtle text-success border border-success-subtle px-2 py-1">
                                                        {product?.standard || 'USDA Organic / GlobalGAP Certified'}
                                                    </span>
                                                </td>
                                            </tr>
                                            <tr>
                                                <th className="bg-light text-muted">Shelf Life</th>
                                                <td className="fw-medium text-dark">{product?.expiry || '3 - 5 days (Keep refrigerated at 4°C - 8°C)'}</td>
                                            </tr>
                                            <tr>
                                                <th className="bg-light text-muted">Calories / Energy</th>
                                                <td className="fw-medium text-dark">{product?.nutrition?.calories || '32 kcal / 100g'}</td>
                                            </tr>
                                            <tr>
                                                <th className="bg-light text-muted">Vitamins &amp; Minerals</th>
                                                <td className="fw-medium text-dark">Vitamin C ({product?.nutrition?.vitaminC || '28 mg'}), Vitamin A, Iron, Potassium</td>
                                            </tr>
                                            <tr>
                                                <th className="bg-light text-muted">Dietary Fiber</th>
                                                <td className="fw-medium text-dark">{product?.nutrition?.fiber || '2.4 g'} (Supports healthy digestion)</td>
                                            </tr>
                                            <tr>
                                                <th className="bg-light text-muted">Safety Guarantee</th>
                                                <td className="fw-medium text-dark">Non-GMO, Zero synthetic pesticide residue</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            {/* Tab 3: Customer Reviews */}
                            <div className="tab-pane fade" id="v-pills-reviews" role="tabpanel" aria-labelledby="v-pills-reviews-tab" tabIndex={0}>
                                <div className="d-flex flex-wrap justify-content-between align-items-center pb-4 mb-4 border-bottom">
                                    <div>
                                        <h4 className="fw-bold text-dark mb-1">Customer Reviews</h4>
                                        <p className="text-muted small mb-0">All reviews are submitted by verified FoodMart shoppers</p>
                                    </div>
                                    <div className="text-center bg-light p-3 rounded-3 border">
                                        <div className="display-6 fw-bold text-warning">{product?.rating || 4.9}</div>
                                        <div className="text-warning small mb-1">
                                            <i className="fa-solid fa-star"></i>
                                            <i className="fa-solid fa-star"></i>
                                            <i className="fa-solid fa-star"></i>
                                            <i className="fa-solid fa-star"></i>
                                            <i className="fa-solid fa-star"></i>
                                        </div>
                                        <small className="text-muted">Based on {product?.reviewsCount || 128} reviews</small>
                                    </div>
                                </div>

                                <div className="review-list">
                                    <div className="review-item mb-4 pb-4 border-bottom">
                                        <div className="d-flex align-items-center justify-content-between mb-2">
                                            <div className="d-flex align-items-center gap-2">
                                                <div className="rounded-circle bg-success text-white fw-bold d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                                                    HB
                                                </div>
                                                <div>
                                                    <h6 className="fw-bold mb-0 text-dark">Hannah Brooks</h6>
                                                    <small className="text-success"><i className="fa-solid fa-circle-check me-1"></i>Verified Purchase</small>
                                                </div>
                                            </div>
                                            <div className="text-warning small">
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <span className="text-muted ms-2 small">• 2 days ago</span>
                                            </div>
                                        </div>
                                        <p className="text-secondary mb-0">
                                            Arrived super fresh and crisp! Clean eco-friendly packaging and fast delivery within two hours. Definitely ordering again from FoodMart!
                                        </p>
                                    </div>

                                    <div className="review-item mb-4 pb-4 border-bottom">
                                        <div className="d-flex align-items-center justify-content-between mb-2">
                                            <div className="d-flex align-items-center gap-2">
                                                <div className="rounded-circle bg-primary text-white fw-bold d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                                                    MC
                                                </div>
                                                <div>
                                                    <h6 className="fw-bold mb-0 text-dark">Michael Chen</h6>
                                                    <small className="text-success"><i className="fa-solid fa-circle-check me-1"></i>Verified Purchase</small>
                                                </div>
                                            </div>
                                            <div className="text-warning small">
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <span className="text-muted ms-2 small">• 1 week ago</span>
                                            </div>
                                        </div>
                                        <p className="text-secondary mb-0">
                                            Genuine organic quality—noticeably sweeter and fresher than standard supermarket produce. Great value for the price.
                                        </p>
                                    </div>
                                </div>

                                <div className="add-review mt-5 bg-light p-4 rounded-4 border">
                                    <h5 className="fw-bold text-dark mb-2">Write a Review</h5>
                                    <p className="text-muted small mb-4">Share your experience to help other shoppers choose the best fresh produce</p>
                                    
                                    <form onSubmit={(e) => { e.preventDefault(); alert('Thank you for submitting your product review!'); e.target.reset(); }}>
                                        <div className="row g-3">
                                            <div className="col-12">
                                                <label className="form-label fw-semibold">Overall Rating</label>
                                                <div className="text-warning fs-5">
                                                    <i className="fa-solid fa-star cursor-pointer me-1"></i>
                                                    <i className="fa-solid fa-star cursor-pointer me-1"></i>
                                                    <i className="fa-solid fa-star cursor-pointer me-1"></i>
                                                    <i className="fa-solid fa-star cursor-pointer me-1"></i>
                                                    <i className="fa-solid fa-star cursor-pointer"></i>
                                                </div>
                                            </div>
                                            <div className="col-12">
                                                <textarea className="form-control" rows={3} placeholder="Tell us about the freshness, packaging, and delivery experience..." required></textarea>
                                            </div>
                                            <div className="col-md-6">
                                                <input type="text" className="form-control" placeholder="Your Full Name *" required />
                                            </div>
                                            <div className="col-md-6">
                                                <input type="email" className="form-control" placeholder="Email Address *" required />
                                            </div>
                                            <div className="col-12">
                                                <button type="submit" className="btn btn-primary px-4 py-2">
                                                    Submit Review
                                                </button>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default ProductInfo;

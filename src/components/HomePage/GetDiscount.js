import bgleavesimgpattern from '../../images/bg-leaves-img-pattern.png';

function GetDiscount() {
    return (
        <section className="py-5">
            <div className="container-fluid">
                <div className="bg-secondary py-5 my-5 rounded-5" style={{ background: `url(${bgleavesimgpattern}) no-repeat` }}>
                    <div className="container my-5">
                        <div className="row">
                            <div className="col-md-6 p-5">
                                <div className="section-header">
                                    <h2 className="section-title display-4">Get <span className="text-primary">25% Discount</span> on your first purchase</h2>
                                </div>
                                <p>Discover farm-fresh organic groceries delivered to your door—guaranteed freshness and wholesome quality for your whole family.</p>
                            </div>
                            <div className="col-md-6 p-5">
                                <form onSubmit={(e) => e.preventDefault()}>
                                    <div className="mb-3">
                                        <label htmlFor="name" className="form-label">Name</label>
                                        <input type="text" className="form-control form-control-lg" name="name" id="name" placeholder="Enter your full name" />
                                    </div>
                                    <div className="mb-3">
                                        <label htmlFor="email" className="form-label">Email</label>
                                        <input type="email" className="form-control form-control-lg" name="email" id="email" placeholder="abc@example.com" />
                                    </div>
                                    <div className="form-check form-check-inline mb-3">
                                        <label className="form-check-label" htmlFor="subscribe">
                                            <input className="form-check-input" type="checkbox" id="subscribe" defaultValue="subscribe" />
                                            Subscribe to the newsletter</label>
                                    </div>
                                    <div className="d-grid gap-2">
                                        <button type="submit" className="btn btn-dark btn-lg">Submit</button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
export default GetDiscount;

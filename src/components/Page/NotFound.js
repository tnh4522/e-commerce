import { Link } from 'react-router-dom';

function NotFound() {
    return (
        <section className="py-5">
            <div className="container-fluid">
                <div className="empty-state text-center py-5">
                    <h1 className="page-title display-4 fw-bold">Page Not Found (404)</h1>
                    <p className="text-muted fs-5 mt-3">The page you are looking for does not exist or has been moved to another URL.</p>
                    <div className="d-flex justify-content-center gap-2 flex-wrap mt-4">
                        <Link to="/" className="btn btn-dark px-4 py-2">Back to Home</Link>
                        <Link to="/shop" className="btn btn-primary px-4 py-2">Explore Products</Link>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default NotFound;

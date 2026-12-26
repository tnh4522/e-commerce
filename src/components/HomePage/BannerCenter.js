import { Link } from 'react-router-dom';
import backgroundImageAd3 from '../../images/ad-image-3.png';
import backgroundImageAd4 from '../../images/ad-image-4.png';

function BannerCenter() {
    return (
        <section className="py-5">
            <div className="container-fluid">
                <div className="row">
                    <div className="col-md-6">
                        <div className="banner-ad bg-danger mb-3" style={{ background: `url(${backgroundImageAd3})`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right bottom' }}>
                            <div className="banner-content p-5">
                                <div className="categories text-primary fs-3 fw-bold">Up to 25% Off</div>
                                <h3 className="banner-title">Luxa Dark Chocolate</h3>
                                <p>Rich, velvety organic cacao with an unforgettable bittersweet finish.</p>
                                <Link to="/shop-category/6" className="btn btn-dark text-uppercase">Shop Now</Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="banner-ad bg-info" style={{ background: `url(${backgroundImageAd4})`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right bottom' }}>
                            <div className="banner-content p-5">
                                <div className="categories text-primary fs-3 fw-bold">Up to 25% Off</div>
                                <h3 className="banner-title">Creamy Vanilla Muffins</h3>
                                <p>Freshly baked every morning—light, fluffy, and bursting with natural vanilla flavor.</p>
                                <Link to="/shop-category/2" className="btn btn-dark text-uppercase">Shop Now</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
export default BannerCenter;

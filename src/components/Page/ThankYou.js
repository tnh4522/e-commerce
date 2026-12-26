import { Link } from 'react-router-dom';
import API from '../API/API';
import { useEffect, useState, useRef } from 'react';
import { safeParseJSON } from '../utils/cartUtils';

function ThankYou() {
    const [orderCode, setOrderCode] = useState('');
    const hasSubmitted = useRef(false);

    useEffect(() => {
        if (hasSubmitted.current) return;
        
        const orderData = safeParseJSON(localStorage.getItem('orderData'));
        if (orderData) {
            hasSubmitted.current = true;
            setOrderCode(orderData.description || '');
            
            API.post('order/add', orderData)
                .then(() => {
                    localStorage.removeItem('orderData');
                    localStorage.removeItem('data');
                    localStorage.removeItem('cart');
                    localStorage.removeItem('cartTotalItem');
                    localStorage.removeItem('priceTotalAll');
                    // Dispatch cart update event so header badge resets
                    window.dispatchEvent(new CustomEvent('cartUpdated', { detail: { totalItems: 0 } }));
                })
                .catch(err => {
                    console.error('Failed to submit order:', err);
                });
        }
    }, []);

    return (
        <div>
            <section className="py-5">
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-md-8">
                            <div className="thank-you-content text-center">
                                <i className="fa-solid fa-circle-check" style={{ fontSize: '100px', color: '#00bdaa', marginBottom: '20px' }}></i>
                                <h2 className="mb-4">Thank You for Your Order at FoodMart!</h2>
                                <p className="mb-3">Your order has been successfully placed and is now being prepared for prompt delivery.</p>
                                {orderCode && <p className="mb-3">Your order reference is: <strong>#{orderCode}</strong></p>}
                                <p className="mb-3">Order confirmation details have been sent to your <a href="https://mail.google.com" target='_blank' rel='noreferrer'><strong>Email</strong></a> inbox. <br /> <strong>Estimated delivery time: within 24 - 48 hours.</strong></p>
                                <p className="mb-3">Need assistance with your order? Please reach out to our <Link to="/contact">Customer Support Team</Link>.</p>
                                <Link to="/" className="btn btn-primary px-4 py-2">Back to Home</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section id="thank-you" className="py-5 bg-light-grey">
                <div className="container-fluid">
                    <div className="row justify-content-center">
                        <div className="col-md-12">
                            <div className="contact-information">
                                <div className="section-header">
                                    <h2 className="section-title"><span className="text-primary">Get in</span> Touch</h2>
                                    <p>Our FoodMart support specialists are available 24/7 to help you.</p>
                                </div>
                                <div className="row">
                                    <div className="d-flex flex-wrap">
                                        <div className="col-md-6">
                                            <div className="detail">
                                                <h3>Customer Support Hotline</h3>
                                                <ul className="list-unstyled">
                                                    <li><i className="icon icon-phone" />+1 (415) 555-0148</li>
                                                    <li><i className="icon icon-phone" />+1 (415) 555-0199</li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="col-md-6 border-bottom">
                                            <div className="detail">
                                                <h3>Email</h3>
                                                <ul className="list-unstyled">
                                                    <li><i className="icon icon-envelope" /><Link to="mailto:support@foodmart.com">support@foodmart.com</Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="col-md-6 border-right">
                                            <div className="address detail">
                                                <h3>Main Store Address</h3>
                                                <ul className="list-unstyled">
                                                    <li><i className="icon icon-location" /><span>123 Market Street, Suite 400, San Francisco, CA 94105</span></li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="detail">
                                                <h3>Social Channels</h3>
                                                <ul className="social-links list-unstyled d-flex">
                                                    <li><Link to="#" className="icon icon-facebook" aria-label="Facebook" /></li>
                                                    <li><Link to="#" className="icon icon-twitter" aria-label="Twitter" /></li>
                                                    <li><Link to="#" className="icon icon-youtube" aria-label="YouTube" /></li>
                                                    <li><Link to="#" className="icon icon-linkedin-square" aria-label="LinkedIn" /></li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
export default ThankYou;

import { Link, useNavigate } from "react-router-dom";
import backgroundPattern from '../../images/background-pattern.jpg';
import { useEffect, useRef, useState } from "react";
import CryptoJS from 'crypto-js'
import axios from "axios";
import dayjs from "dayjs";
import emailjs from '@emailjs/browser';
import dataService from "../../services/dataService";
import { calculateCartTotal, formatCurrency, getStoredCart, safeParseJSON, sanitizeQuantity } from "../utils/cartUtils";
import { getProductImageSrc, getProductName, getProductPrice } from "../utils/productUtils";

function CheckOut() {
    const form = useRef();
    let navigater = useNavigate();
    const [cart] = useState(() => getStoredCart());
    const user = safeParseJSON(localStorage.getItem('user'));
    const [formErrors, setFormErrors] = useState({});
    const [submitError, setSubmitError] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [orderItems, setOrderItems] = useState([]);

    function getRandomNumber() {
        return Math.floor(Math.random() * 100000) + 1;
    };
    const randomNumber = getRandomNumber();
    const [data, setData] = useState({
        idOrder: randomNumber,
        name: user ? user.name : '',
        address: user ? user.address : '',
        phone: user ? user.phone : '',
        email: user ? user.email : '',
        description: user ? 'ORD-'.concat(user.phone) : ''
    });
    const priceTotalAll = calculateCartTotal(orderItems) || parseFloat(localStorage.getItem('priceTotalAll')) || 0;

    useEffect(() => {
        const cartData = Object.keys(cart).reduce((data, key) => {
            data[cart[key].id] = cart[key].quantity;
            return data;
        }, {});

        if (Object.keys(cartData).length === 0) return;

        dataService.getCartProducts(cartData)
            .then((products) => {
                const list = Array.isArray(products) ? products : [];
                setOrderItems(list.map((item) => ({
                    ...item,
                    quantity: sanitizeQuantity(cart[String(item.id)]?.quantity ?? item.quantity),
                })));
            })
            .catch(() => {
                setOrderItems([]);
            });
    }, [cart]);

    if (!cart || Object.keys(cart).length === 0) {
        return (
            <div className="container-fluid py-5 text-center">
                <h3>Your cart is empty</h3>
                <p>Please add some products to your cart before proceeding to checkout.</p>
                <Link to="/shop" className="btn btn-primary">Go to Shop</Link>
            </div>
        );
    }

    function handleChange(e) {
        const newData = { ...data }
        newData[e.target.name] = e.target.value;
        if (e.target.name === 'phone') {
            newData.description = 'ORD-'.concat(e.target.value || '');
        }
        setData(newData);
        setFormErrors((errors) => ({ ...errors, [e.target.name]: '' }));
    };

    function validateForm() {
        const errors = {};
        if (!data.name.trim()) errors.name = 'Please enter your full name.';
        if (!data.address.trim()) errors.address = 'Please enter your shipping address.';
        if (!/^[0-9+\-\s()]{8,20}$/.test(data.phone.trim())) errors.phone = 'Please enter a valid phone number.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) errors.email = 'Please enter a valid email address.';
        if (priceTotalAll <= 0) errors.cart = 'Invalid order total. Please review your shopping cart.';
        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    }

    function handleSubmit(e) {
        e.preventDefault();
        setSubmitError('');
        if (!validateForm()) return;
        setSubmitting(true);
        let config = {
            headers: {
                'x-client-id': 'e6a2fc4b-67d4-41fa-9064-e4e85f96f755',
                'x-api-key': '78141ec8-9ed2-4c5e-8c5c-609ed389bf94',
                'Content-Type': 'application/json'
            }
        }
        const amount = Math.max(1, Math.round(priceTotalAll));
        const orderTotal = Number(priceTotalAll.toFixed(2));
        const cancelUrl = 'http://localhost:3000/cart'
        const description = data.description;
        const orderCode = parseInt(data.idOrder);
        const returnUrl = 'http://localhost:3000/thank-you';
        const name = data.name;
        const email = data.email;
        const phone = data.phone;
        const address = data.address;
        const sortedData = `amount=${amount}&cancelUrl=${cancelUrl}&description=${description}&orderCode=${orderCode}&returnUrl=${returnUrl}`;
        const secretKey = 'f0509838332245e2d4a79db36909ef4efdfd7de34725206d40b4dfb01c750c0b';
        const signature = CryptoJS.HmacSHA256(sortedData, secretKey).toString(CryptoJS.enc.Hex);

        const formData = {
            'orderCode': orderCode,
            'amount': amount,
            'description': description,
            'buyerName': name,
            'buyerEmail': email,
            'buyerPhone': phone,
            'buyerAddress': address,
            'cancelUrl': cancelUrl,
            'returnUrl': returnUrl,
            'signature': signature
        };

        const orderData = {
            'userId': user ? user.id : '',
            'name': name,
            'email': email,
            'phone': phone,
            'address': address,
            'description': description,
            'total': orderTotal,
            'date': new Date().toISOString(),
            'status': 'In Transit',
            'paymentMethod': 'Online Payment (QR)',
            'orderDetails': Object.keys(cart).map((key) => {
                return {
                    'productId': parseInt(cart[key].id, 10),
                    'quantity': sanitizeQuantity(cart[key].quantity),
                }
            })
        };

        axios.post('https://api-merchant.payos.vn/v2/payment-requests', formData, config)
            .then(res => {
                localStorage.setItem('data', JSON.stringify(res.data.data));
                localStorage.setItem('orderData', JSON.stringify(orderData));
                navigater('/payment');
            }).catch(err => {
                setSubmitError('Payment processing failed. Please check your billing details and try again.');
            }).finally(() => {
                setSubmitting(false);
            });

        emailjs.sendForm('service_4bzeg5e', 'template_ulcz6dg', form.current, '2QVLowuJSd6aP7lpj')
            .catch(() => {});
    };
    
    let date = dayjs().format('MM/DD/YYYY');
    let estimate_date = dayjs().add(3, 'day').format('MM/DD/YYYY');

    return (
        <div>
            <section className="py-5 mb-5" style={{ background: `url(${backgroundPattern})` }}>
                <div className="container-fluid">
                    <div className="d-flex justify-content-between">
                        <h1 className="page-title pb-2">Checkout</h1>
                        <nav className="breadcrumb fs-6">
                            <Link className="breadcrumb-item nav-link" to="/">Home</Link>
                            <Link className="breadcrumb-item nav-link" to="/shop">Shop</Link>
                            <span className="breadcrumb-item active" aria-current="page">Checkout</span>
                        </nav>
                    </div>
                </div>
            </section>
            <section className="shopify-cart checkout-wrap py-5">
                <div className="container-fluid">
                    <form className="form-group was-validated" method="post" ref={form} onSubmit={handleSubmit} noValidate>
                        <div className="row d-flex flex-wrap">
                            <div className="col-lg-6">
                                <h4 className="text-dark pb-4">Billing Details</h4>
                                <div className="billing-details">
                                    <input type="hidden" name="idOrder" value={data.idOrder} />
                                    {user ? '' : <input type="hidden" name="userId" value={user ? user.id : ''} />}
                                    <label htmlFor="fname">Full Name *</label>
                                    <input type="text" id="fname" name="name" className={`form-control mt-2 ps-3 ${formErrors.name ? 'is-invalid' : ''}`} value={data.name} onChange={handleChange} required />
                                    {formErrors.name && <div className="invalid-feedback d-block mb-3">{formErrors.name}</div>}
                                    <label htmlFor="address">Shipping Address *</label>
                                    <input type="text" id="address" name="address" className={`form-control mt-3 ps-3 ${formErrors.address ? 'is-invalid' : ''}`} value={data.address} onChange={handleChange} required />
                                    {formErrors.address && <div className="invalid-feedback d-block mb-3">{formErrors.address}</div>}
                                    <label htmlFor="phone">Phone Number *</label>
                                    <input type="tel" id="phone" name="phone" className={`form-control mt-2 ps-3 ${formErrors.phone ? 'is-invalid' : ''}`} value={data.phone} onChange={handleChange} required />
                                    {formErrors.phone && <div className="invalid-feedback d-block mb-3">{formErrors.phone}</div>}
                                    <label htmlFor="email">Email Address *</label>
                                    <input type="email" id="email" name="email" className={`form-control mt-2 ps-3 ${formErrors.email ? 'is-invalid' : ''}`} value={data.email} onChange={handleChange} required />
                                    {formErrors.email && <div className="invalid-feedback d-block mb-3">{formErrors.email}</div>}
                                    <label htmlFor="order-notes">Order Notes (Optional)</label>
                                    <input type="hidden" name="description" value={data.description} />
                                    <textarea id="order-notes" className="form-control pt-3 pb-3 ps-3 mt-2" placeholder="Special instructions for delivery..."></textarea>
                                    <input type="hidden" name="total" value={priceTotalAll} />
                                    <input type="hidden" name="date" value={date} />
                                    <input type="hidden" name="estimate_date" value={estimate_date} />
                                </div>
                            </div>
                            <div className="col-lg-6">
                                <div className="your-order mt-5">
                                    <h4 className="display-7 text-dark pb-4">Your Order</h4>
                                    <div className="total-price">
                                        {submitError && <div className="alert alert-danger" role="alert">{submitError}</div>}
                                        {formErrors.cart && <div className="alert alert-danger" role="alert">{formErrors.cart}</div>}
                                        <div className="checkout-items mb-4">
                                            {orderItems.length > 0 ? orderItems.map((item) => (
                                                <div className="checkout-item d-flex align-items-center gap-3 py-2 border-bottom" key={item.id}>
                                                    <img src={getProductImageSrc(item)} alt={getProductName(item)} width={56} height={56} className="object-fit-cover rounded" />
                                                    <div className="flex-grow-1">
                                                        <strong>{getProductName(item)}</strong>
                                                        <div className="text-muted small">Qty: {sanitizeQuantity(item.quantity)} x {formatCurrency(getProductPrice(item))}</div>
                                                    </div>
                                                    <span>{formatCurrency(getProductPrice(item) * sanitizeQuantity(item.quantity))}</span>
                                                </div>
                                            )) : (
                                                <p className="text-muted">Loading order items. Your order total is shown below.</p>
                                            )}
                                        </div>
                                        <table cellSpacing={0} className="table">
                                            <tbody>
                                                <tr className="order-total border-bottom pt-2 pb-2 text-uppercase">
                                                    <th>Total</th>
                                                    <td data-title="Total">
                                                        <span className="price-amount amount ps-5">
                                                            <bdi>
                                                                <span className="price-currency-symbol">{formatCurrency(priceTotalAll)}</span></bdi>
                                                        </span>
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                        <div className="list-group mt-5 mb-3">
                                            <label className="list-group-item d-flex gap-2 border-0">
                                                <input className="form-check-input flex-shrink-0" type="radio" name="listGroupRadios" id="listGroupRadios1" defaultValue defaultChecked />
                                                <span>
                                                    <strong className="text-uppercase">Direct Bank Transfer / QR Payment</strong>
                                                    <small className="d-block text-body-secondary">Scan a QR code or transfer directly from your bank account for instant confirmation.</small>
                                                </span>
                                            </label>
                                            <label className="list-group-item d-flex gap-2 border-0">
                                                <input className="form-check-input flex-shrink-0" type="radio" name="listGroupRadios" id="listGroupRadios2" defaultValue />
                                                <span>
                                                    <strong className="text-uppercase">Digital Wallet (Apple Pay / PayPal)</strong>
                                                    <small className="d-block text-body-secondary">Pay quickly and securely using your favorite digital wallet.</small>
                                                </span>
                                            </label>
                                            <label className="list-group-item d-flex gap-2 border-0">
                                                <input className="form-check-input flex-shrink-0" type="radio" name="listGroupRadios" id="listGroupRadios3" defaultValue />
                                                <span>
                                                    <strong className="text-uppercase">Cash on Delivery (COD)</strong>
                                                    <small className="d-block text-body-secondary">Pay with cash upon delivery when your order arrives at your doorstep.</small>
                                                </span>
                                            </label>
                                            <label className="list-group-item d-flex gap-2 border-0">
                                                <input className="form-check-input flex-shrink-0" type="radio" name="listGroupRadios" id="listGroupRadios4" defaultValue />
                                                <span>
                                                    <strong className="text-uppercase">Credit / Debit Card (Visa / Mastercard)</strong>
                                                    <small className="d-block text-body-secondary">PCI-DSS compliant card processing for major international credit and debit cards.</small>
                                                </span>
                                            </label>
                                        </div>
                                        <button type="submit" name="submit" className="btn btn-dark btn-lg text-uppercase btn-rounded-none w-100" disabled={submitting}>
                                            {submitting ? 'Processing...' : 'Place an Order'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </section>
        </div>
    )
}
export default CheckOut;

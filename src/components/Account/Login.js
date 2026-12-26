import { Link } from 'react-router-dom';
import backgroundPattern from '../../images/background-pattern.jpg';
import { useState } from "react";
import FormError from "../Error/FormError";
import { useNavigate } from "react-router-dom";
import API from '../API/API';

function Login() {
    const [getInput, setInput] = useState({
        email: '',
        password: ''
    });
    const [getError, setError] = useState("");
    function handleInput(e) {
        const nameInput = e.target.name;
        const valueInput = e.target.value;
        setInput((state) => ({
            ...state,
            [nameInput]: valueInput
        }));
    }
    const navigate = useNavigate();
    function handleSubmit(e) {
        e.preventDefault();
        let errorSubmit = {};
        let flag = true;
        if (getInput.email === '') {
            errorSubmit.email = 'Please enter your email address!';
            flag = false;
        }
        if (getInput.password === '') {
            errorSubmit.password = 'Please enter your password!';
            flag = false;
        }
        if (flag === false) {
            setError(errorSubmit);
        } else {
            setError('');
            API.post('user/login', getInput)
                .then(res => {
                    localStorage.setItem('user', JSON.stringify(res.data));
                    navigate('/');
                })
                .catch(err => {
                    errorSubmit.email = 'Invalid email or password!';
                    setError(errorSubmit);
                })
        }
    }
    return (
        <div>
            <section className="py-5 mb-5" style={{ background: `url(${backgroundPattern})` }}>
                <div className="container-fluid">
                    <div className="d-flex justify-content-between">
                        <h1 className="page-title pb-2">Sign In</h1>
                        <nav className="breadcrumb fs-6">
                            <Link className="breadcrumb-item nav-link" to="/">Home</Link>
                            <Link className="breadcrumb-item nav-link" to="/shop">Shop</Link>
                            <span className="breadcrumb-item active" aria-current="page">Sign In</span>
                        </nav>
                    </div>
                </div>
            </section>
            <section id="login-form" className="py-5">
                <div className="container-sm">
                    <div className="row justify-content-center">
                        <div className="col-lg-4 p-5 border shadow-sm rounded-3 bg-white">
                            <h5 className="text-uppercase mb-4 fw-bold">Sign In to Your Account</h5>
                            <form id="form" className="form-group flex-wrap" onSubmit={handleSubmit} method="post">
                                <div className="col-12 pb-3">
                                    <label className="form-label">Email Address *</label>
                                    <input className="form-control" type="email" placeholder="Enter your email address" name="email" value={getInput.email} onChange={handleInput} required autoComplete="email" autoFocus />
                                </div>
                                <div className="col-12 pb-3">
                                    <label className="form-label">Password *</label>
                                    <input className="form-control" type="password" placeholder="Enter your password" name="password" value={getInput.password} onChange={handleInput} required />
                                </div>
                                <FormError error={getError} />
                                <div className="col-12 pb-3">
                                    <label className="form-check-label">
                                        <input type="checkbox" className="form-check-input me-2" />
                                        <span>Remember me</span>
                                    </label>
                                </div>
                                <div className="col-12">
                                    <button type="submit" name="submit" className="btn btn-primary text-uppercase w-100 py-2">Sign In</button>
                                    <p className="mt-3 mb-0 text-center">Don't have an account? <Link to="/register">Register now</Link></p>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
export default Login;

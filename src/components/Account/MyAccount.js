import { Link } from 'react-router-dom';
import backgroundPattern from '../../images/background-pattern.jpg';
import React, { useEffect, useRef } from "react";
import { notification, Card } from 'antd';
import { useState } from "react";
import FormError from "../Error/FormError";
import API from "../API/API";
import { fallbackImage, getImageSrc } from '../utils/imageUtils';

function MyAccount() {
    const [getInput, setInput] = useState({
        id: 0,
        name: '',
        email: '',
        phone: '',
        password: '',
        address: '',
        country: '',
        avatar: ''
    });

    const [api, contextHolder] = notification.useNotification();
    const openNotificationWithIcon = (type) => {
        api[type]({
            message: type === 'success' ? 'Success' : 'Failed',
            description: type === 'success' ? 'Profile updated successfully!' : 'Update failed! Please try again.',
        });
    };

    const inputFileRef = useRef(null);
    const handlePhotoChangeClick = (event) => {
        event.preventDefault();
        inputFileRef.current.click();
    };

    useEffect(() => {
        let getUserData = JSON.parse(localStorage.getItem('user'));
        if (getUserData) {
            setInput((state) => {
                return {
                    ...state,
                    id: getUserData.id,
                    name: getUserData.name,
                    email: getUserData.email,
                    phone: getUserData.phone,
                    address: getUserData.address,
                    country: getUserData.country,
                    avatar: getUserData.avatar
                }
            });
        }
    }, []);

    const [getError, setError] = useState("");
    function handleInput(e) {
        const nameInput = e.target.name;
        const valueInput = e.target.value;
        setInput((state) => ({
            ...state,
            [nameInput]: valueInput
        }));
    }

    function handleSubmit(e) {
        e.preventDefault();
        let errorSubmit = {};
        let flag = true;
        if (getInput.name === '') {
            errorSubmit.name = 'Please enter your full name!';
            flag = false;
        }
        if (getInput.email === '') {
            errorSubmit.email = 'Please enter your email address!';
            flag = false;
        }
        if (getInput.phone === '') {
            errorSubmit.phone = 'Please enter your phone number!';
            flag = false;
        }
        if (getInput.address === '') {
            errorSubmit.address = 'Please enter your address!';
            flag = false;
        }
        if (getInput.country === '') {
            errorSubmit.country = 'Please enter your country!';
            flag = false;
        }
        const typeFile = ['image/png', 'image/jpg', 'image/jpeg', 'image/svg'];
        if (getInput.file && typeFile.indexOf(getInput.file.type) === -1) {
            errorSubmit.avatar = 'Invalid image format!';
            flag = false;
        }
        if (!flag) {
            setError(errorSubmit);
        }
        else {
            setError("");
            const formData = {
                name: getInput.name,
                email: getInput.email,
                password: getInput.password === '' ? null : getInput.password,
                phone: getInput.phone,
                address: getInput.address,
                country: getInput.country,
                avatar: getInput.file ? getInput.file.name : null
            }

            API.post('user/update/' + getInput.id, formData)
                .then(res => {
                    localStorage.setItem('user', JSON.stringify(res.data));
                    openNotificationWithIcon('success');
                })
                .catch(err => {
                    errorSubmit.email = "An error occurred. Please try again!";
                    setError(errorSubmit);
                    openNotificationWithIcon('error');
                });
        }
    };

    function handleInputFile(e) {
        const fileInput = e.target.files;
        if (!fileInput || fileInput.length === 0) return;
        let reader = new FileReader();
        reader.onload = function (e) {
            setInput((state) => {
                return {
                    ...state,
                    avatar: e.target.result,
                    file: fileInput[0]
                }
            });
        };
        reader.readAsDataURL(fileInput[0]);
    };

    const avatar = getInput.avatar;
    const imgSrc = avatar?.startsWith('data:') ? avatar : getImageSrc(avatar);

    return (
        <div>
            {contextHolder}
            <section className="py-5 mb-5" style={{ background: `url(${backgroundPattern})` }}>
                <div className="container-fluid">
                    <div className="d-flex justify-content-between">
                        <h1 className="page-title pb-2">My Account</h1>
                        <nav className="breadcrumb fs-6">
                            <Link className="breadcrumb-item nav-link" to="/">Home</Link>
                            <Link className="breadcrumb-item nav-link" to="/shop">Shop</Link>
                            <span className="breadcrumb-item active" aria-current="page">My Account</span>
                        </nav>
                    </div>
                </div>
            </section>
            <section id="login-form" className="py-5">
                <div className="container-sm">
                    <div className="row justify-content-center">
                        <div className="col-sm-8 p-5 border shadow-sm rounded-3 bg-white">
                            <h5 className="text-uppercase mb-4 fw-bold">Update Profile Information</h5>
                            <form id="form" className="form-group flex-wrap" method='post' onSubmit={handleSubmit} encType='multipart/form-data'>
                                <div className="col-12 pb-3">
                                    <label className="form-label">Full Name *</label>
                                    <input type="text" name="name" value={getInput.name} className="form-control" onChange={handleInput} autoFocus />
                                </div>
                                <div className="col-12 pb-3">
                                    <label className="form-label">Email Address</label>
                                    <input type="email" name="email" value={getInput.email} className="form-control" onChange={handleInput} readOnly />
                                </div>
                                <div className="col-12 pb-3">
                                    <label className="form-label">New Password</label>
                                    <input type="password" name="password" className="form-control" onChange={handleInput} placeholder='Enter a new password (leave blank to keep current)' />
                                </div>
                                <div className="col-12 pb-3">
                                    <label className="form-label">Phone Number *</label>
                                    <input type="text" name="phone" className="form-control" onChange={handleInput} value={getInput.phone} />
                                </div>
                                <div className="col-12 pb-3">
                                    <label className="form-label">Shipping Address *</label>
                                    <input type="text" name="address" className="form-control" onChange={handleInput} value={getInput.address} />
                                </div>
                                <div className="col-12 pb-3">
                                    <label className="form-label">Country *</label>
                                    <input type="text" name="country" className="form-control" onChange={handleInput} value={getInput.country} />
                                </div>
                                <div className="col-12 pb-3">
                                    <input type="file" name="avatar" style={{ display: 'none' }} className="form-control" onChange={handleInputFile} ref={inputFileRef} />
                                </div>
                                <div className="col-12">
                                    <button type="submit" name="submit" className="btn btn-primary text-uppercase w-100 py-2">Save Changes</button>
                                </div>
                            </form>
                            <FormError error={getError} />
                        </div>
                        <div className="col-md-4 p-5 border shadow-sm rounded-3 bg-white ms-md-3 mt-4 mt-md-0">
                            <div className="card border-0">
                                <div className="card-body text-center">
                                    <img src={imgSrc} className="img-fluid rounded-circle mb-3 shadow-sm" width="128" height="128" alt="Avatar" onError={(e) => { e.currentTarget.src = fallbackImage; }} style={{ objectFit: 'cover' }} />
                                    <h5 className="card-title mb-1 fw-bold">{getInput.name}</h5>
                                    <div className="text-muted mb-3">{getInput.email}</div>
                                    <div>
                                        <Link className="btn btn-primary btn-sm px-3" to="" onClick={handlePhotoChangeClick}>Change Avatar</Link>
                                    </div>
                                </div>
                            </div>
                            <Card type="inner" style={{ marginTop: 16 }} title="Default Shipping Address" >
                                <p><strong>Address:</strong> {getInput.address}</p>
                                <p><strong>Country:</strong> {getInput.country}</p>
                                <p><strong>Phone:</strong> {getInput.phone}</p>
                                <p><strong>Email:</strong> {getInput.email}</p>
                            </Card>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
export default MyAccount;

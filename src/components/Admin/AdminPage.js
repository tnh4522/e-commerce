import { Link } from 'react-router-dom';
import backgroundPattern from '../../images/background-pattern.jpg';
import { useEffect, useState } from 'react';
import API from '../API/API';
import { fallbackImage, getImageSrc } from '../utils/imageUtils';

function AdminUserPage() {
    const [getData, setData] = useState([]);

    useEffect(() => {
        API.get('user/list')
            .then(function (response) {
                setData(response.data);
            })
            .catch(function (error) {
                console.log(error);
            });
    }, []);

    function renderRole(role) {
        if (role === 1) {
            return 'Admin';
        } else if (role === 2) {
            return 'Seller';
        } else {
            return 'Customer';
        }
    };

    function renderData() {
        return getData.map((value, key) => {
            return (
                <tr key={key}>
                    <td>{value.id}</td>
                    <td>
                        <img 
                            src={getImageSrc(value.avatar)} 
                            alt={value.name} 
                            width="60px" 
                            height="60px" 
                            style={{ objectFit: 'cover', borderRadius: '50%' }}
                            onError={(e) => { e.currentTarget.src = fallbackImage; }} 
                        />
                    </td>
                    <td className="fw-semibold">{value.name}</td>
                    <td>{value.email}</td>
                    <td>{value.phone}</td>
                    <td>{value.address}</td>
                    <td id={value.level}>
                        <span className={`badge ${value.level === 1 ? 'bg-danger' : value.level === 2 ? 'bg-warning text-dark' : 'bg-success'}`}>
                            {renderRole(value.level)}
                        </span>
                    </td>
                    <td><Link to={'/admin/update/' + value.id}><button type="button" className="btn btn-primary btn-sm">Update</button></Link></td>
                    <td><button id={value.id} type="button" className="btn btn-danger btn-sm" onClick={deleteUser}>Delete</button></td>
                </tr>
            )
        })
    };

    function deleteUser(e) {
        const id = e.target.id;
        const level = e.target.parentNode.parentNode.childNodes[6].id;
        if (level === '1' || level === '2') {
            alert('You cannot delete an Admin or Seller account!');
            return;
        };
        if (window.confirm('Are you sure you want to delete this user?')) {
            API.delete(`user/${id}`)
                .then(function (response) {
                    if (response.status === 200) {
                        setData(prev => prev.filter(u => String(u.id) !== String(id)));
                    }
                })
                .catch(function (error) {
                    console.log(error);
                });
        }
    };
    
    return (
        <div>
            <section className="py-5 mb-5" style={{ background: `url(${backgroundPattern})` }}>
                <div className="container-fluid">
                    <div className="d-flex justify-content-between">
                        <h1 className="page-title pb-2">User Management</h1>
                        <nav className="breadcrumb fs-6">
                            <Link className="breadcrumb-item nav-link" to="/">Home</Link>
                            <Link className="breadcrumb-item nav-link" to="/admin">Admin</Link>
                            <span className="breadcrumb-item active" aria-current="page">Users</span>
                        </nav>
                    </div>
                </div>
            </section>
            <div className="container-fluid">
                <div className="table-responsive">
                    <table className="table table-hover align-middle">
                        <thead className="table-light">
                            <tr>
                                <th scope="col">ID</th>
                                <th scope='col'>Avatar</th>
                                <th scope="col">Full Name</th>
                                <th scope="col">Email Address</th>
                                <th scope='col'>Phone</th>
                                <th scope="col">Address</th>
                                <th scope="col">Role</th>
                                <th scope="col">Update</th>
                                <th scope="col">Delete</th>
                            </tr>
                        </thead>
                        <tbody className="table-group-divider">
                            {renderData()}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
export default AdminUserPage;

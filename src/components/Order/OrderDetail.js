import { Popover, Steps } from 'antd';
import { useLocation, Link } from "react-router-dom";
import { Card, Col, Row } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import { getProductImageSrc, getProductName, getProductPrice } from '../utils/productUtils';
import { formatCurrency } from '../utils/cartUtils';

export default function OrderDetail() {
    const customDot = (dot, { status, index }) => (
        <Popover
            content={
                <span>
                    Step {index + 1} - Status: {status}
                </span>
            }
        >
            {dot}
        </Popover>
    );

    const location = useLocation();
    const order = location.state;

    if (!order) {
        return (
            <div className="container py-5 text-center">
                <h3>Order Information Not Found</h3>
                <Link to="/order" className="btn btn-primary mt-3">Back to Order List</Link>
            </div>
        );
    }

    const renderProduct = (item) => {
        if (!Array.isArray(item)) return null;
        return item.map((product, index) => {
            const p = product.product || {};
            return (
                <Card key={index} style={{ marginTop: 10 }}>
                    <Row align="middle">
                        <Col span={6} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                            <img src={getProductImageSrc(p)} alt={getProductName(p)} style={{ width: '80px', height: '80px', objectFit: 'cover' }} />
                        </Col>
                        <Col span={14}>
                            <h3>{getProductName(p)}</h3>
                            <p>Unit Price: {formatCurrency(getProductPrice(p))}</p>
                            <p>Quantity: {product.quantity}</p>
                        </Col>
                        <Col span={4}>
                            <p style={{color: '#2bb673', fontWeight: 700, fontSize: '1.1rem'}}>Subtotal: {formatCurrency(getProductPrice(p) * (product.quantity || 1))}</p>
                        </Col>
                    </Row>
                </Card>
            )
        })
    }

    return (
        <div style={{ padding: 20, width: '85%', margin: 'auto' }}>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>Order Details</h2>
                <Link to="/order" className="btn btn-outline-secondary">← Back to Order List</Link>
            </div>
            <Steps
                current={1}
                progressDot={customDot}
                items={[
                    {
                        title: 'Confirmed',
                        description: <UserOutlined style={{ color: 'black', fontSize: 20 }} />,
                    },
                    {
                        title: 'Payment',
                    },
                    {
                        title: 'Processing',
                    },
                    {
                        title: 'Completed',
                    },
                ]}
            />
            <Card style={{ marginTop: 30, backgroundColor: '#f0f2f5' }}>
                <Row gutter={16}>
                    <Col span={12}>
                        <Card title='Shipping Information'>
                            <p><strong>Order Code:</strong> {order.description || order.id}</p>
                            <p><strong>Recipient:</strong> {order.name}</p>
                            <p><strong>Phone Number:</strong> {order.phone}</p>
                            <p><strong>Shipping Address:</strong> {order.address}</p>
                        </Card>
                    </Col>
                    <Col span={12}>
                        <Card title='Payment Information'>
                            <p><strong>Order Date:</strong> {order.date ? (new Date(order.date).toLocaleDateString('en-US') + ' - ' + new Date(order.date).toLocaleTimeString('en-US')) : 'N/A'}</p>
                            <p><strong>Payment Method:</strong> {order.paymentMethod}</p>
                            <p><strong>Status:</strong> {order.status}</p>
                            <p style={{color: '#d9534f', fontWeight: 700, fontSize: '1.2rem'}}>Total Paid: {formatCurrency(order.total)}</p>
                        </Card>
                    </Col>
                </Row>
                <div style={{ marginTop: 20 }}>
                    <h4 className="mb-3">Ordered Items</h4>
                    {renderProduct(order.orderDetails)}
                </div>
            </Card>
        </div>
    )
}

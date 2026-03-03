import React, { useState, useEffect } from 'react';
import { fetchProducts } from '../services/api';

const StudentDashboard = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProducts()
            .then(setProducts)
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <div>Loading products...</div>;

    return (
        <div className="dashboard-grid">
            {products.map(product => (
                <div key={product.id} className="product-card glass-card">
                    <img src={product.image} alt={product.title} style={{ width: '100%', height: '200px', objectFit: 'contain', marginBottom: '1rem' }} />
                    <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>{product.title}</h3>
                    <p style={{ color: 'var(--accent)', fontWeight: 'bold' }}>${product.price}</p>
                </div>
            ))}
        </div>
    );
};

export default StudentDashboard;

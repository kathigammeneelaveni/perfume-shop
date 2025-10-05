// src/pages/Products.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:5000/api/products')
      .then(res => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="container text-center my-5">Loading products...</div>;
  }

  if (products.length === 0) {
    return <div className="container text-center my-5">No products found.</div>;
  }

  return (
    <div className="container my-5">
      <h2 className="mb-4 text-center">Our Perfume Collection</h2>
      <div className="row g-4">
        {products.map(product => (
          <div key={product._id} className="col-12 col-sm-6 col-md-4 col-lg-3">
            <Link to={`/product/${product._id}`} className="text-decoration-none text-dark">
              <div className="card h-100 shadow-sm product-card">
                <img
                  src={product.image}
                  alt={product.name}
                  className="card-img-top"
                  style={{ height: '250px', objectFit: 'cover' }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{product.name}</h5>
                  <p className="card-text text-truncate">{product.description}</p>
                  <div className="mt-auto">
                    <h6 className="text-primary">${product.price}</h6>
                    <button className="btn btn-outline-primary w-100 mt-2">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;

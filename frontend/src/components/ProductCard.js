import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  return (
    <div className="card h-100 shadow-sm border-0 rounded-3 product-card">
      <Link to={`/product/${product._id}`} className="text-decoration-none text-dark">
        <img
          src={product.image}
          alt={product.name}
          className="card-img-top"
          style={{ height: 250, objectFit: 'cover', borderTopLeftRadius: '.375rem', borderTopRightRadius: '.375rem' }}
        />
        <div className="card-body">
          <h5 className="card-title">{product.name}</h5>
          <p className="card-text text-truncate">{product.description}</p>
          <h6 className="text-primary">${product.price}</h6>
        </div>
      </Link>

      <style jsx>{`
        .product-card:hover {
          transform: scale(1.05);
          transition: transform 0.3s ease;
          box-shadow: 0 0.5rem 1rem rgba(0,0,0,0.15);
        }
      `}</style>
    </div>
  );
};

export default ProductCard;

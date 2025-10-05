import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import { useNavigate } from 'react-router-dom'; 

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate(); 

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

  return (
    <>
      {/* Call to Action Banner */}
      <div className="bg-primary text-white p-5 rounded-3 mb-4 text-center">
        <h1 className="display-5 fw-bold">Discover Your Signature Scent</h1>
        <p className="lead">Explore our exclusive collection of luxurious perfumes</p>
        <button
          className="btn btn-outline-light btn-lg"
          onClick={() => navigate('/products')}
        >
          Shop Now
        </button>
      </div>

      {/* Products Grid */}
      <section id="products">
        <h2 className="mb-4">Perfume Collection</h2>
        {loading ? (
          <div className="text-center">Loading products...</div>
        ) : (
          <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
            {products.map(product => (
              <div key={product._id} className="col">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
};

export default Home;

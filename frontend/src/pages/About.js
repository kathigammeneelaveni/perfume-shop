import React from 'react';
import { FaLeaf, FaHeart, FaGlobe } from 'react-icons/fa';

const About = () => {
  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold">About Perfume Shop</h1>
        <p className="lead text-muted mx-auto" style={{ maxWidth: '700px' }}>
          Discover the essence of elegance and sophistication with our carefully curated fragrances.
        </p>
      </div>

      <div className="row text-center gy-4">
        <div className="col-md-4">
          <div className="shadow p-4 rounded bg-light h-100 d-flex flex-column align-items-center justify-content-center">
            <FaLeaf size={50} className="mb-3 text-success" />
            <h3>Natural Ingredients</h3>
            <p className="text-muted">
              We source the finest natural essences to create fragrances that captivate your senses.
            </p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="shadow p-4 rounded bg-light h-100 d-flex flex-column align-items-center justify-content-center">
            <FaHeart size={50} className="mb-3 text-danger" />
            <h3>Crafted with Passion</h3>
            <p className="text-muted">
              Every perfume is crafted by expert perfumers who understand the art of scent.
            </p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="shadow p-4 rounded bg-light h-100 d-flex flex-column align-items-center justify-content-center">
            <FaGlobe size={50} className="mb-3 text-primary" />
            <h3>Worldwide Delivery</h3>
            <p className="text-muted">
              Enjoy our exquisite collection delivered right to your doorstep, anywhere in the world.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-5 text-center">
        <p className="fst-italic text-secondary" style={{ maxWidth: '600px', margin: 'auto' }}>
          “Perfume is the art that makes memory speak.” – Francis Kurkdjian
        </p>
      </div>
    </div>
  );
};

export default About;

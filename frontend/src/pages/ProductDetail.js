import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState("");

  useEffect(() => {
    
    axios.get(`http://localhost:5000/api/products/${id}`)
      .then(res => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });

    
    axios.get(`http://localhost:5000/api/reviews?productId=${id}`)
      .then(res => setReviews(res.data))
      .catch(console.error);
  }, [id]);

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!newReview.trim()) return;

    const reviewToAdd = {
      productId: id,
      content: newReview.trim(),
      date: new Date().toISOString(),
    };

    
    axios.post('http://localhost:5000/api/reviews', reviewToAdd)
      .then(res => {
        setReviews(prev => [res.data, ...prev]);
        setNewReview('');
      })
      .catch(console.error);
  };

  const handleShare = () => {
    const url = window.location.href;
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: "Check out this amazing perfume!",
        url,
      }).catch(console.error);
    } else {
      
      navigator.clipboard.writeText(url).then(() => alert('Link copied to clipboard!'));
    }
  };

  if (loading) return <div className="text-center mt-5">Loading product...</div>;
  if (!product) return <div className="text-center mt-5">Product not found.</div>;

  return (
    <div className="row">
      <div className="col-md-6">
        {/* Images Gallery */}
        <img
          src={product.images ? product.images[activeImageIndex] : product.image}
          alt={product.name}
          className="img-fluid rounded mb-3"
          style={{ maxHeight: 400, objectFit: 'contain', width: '100%' }}
        />
        {product.images && product.images.length > 1 && (
          <div className="d-flex gap-2">
            {product.images.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`${product.name} ${idx + 1}`}
                onClick={() => setActiveImageIndex(idx)}
                style={{
                  cursor: 'pointer',
                  border: idx === activeImageIndex ? '2px solid #0d6efd' : '1px solid #ccc',
                  borderRadius: 4,
                  height: 60,
                  objectFit: 'cover',
                  width: 60,
                }}
              />
            ))}
          </div>
        )}
      </div>

      <div className="col-md-6">
        <h2>{product.name}</h2>
        <h4 className="text-primary">${product.price}</h4>
        <p>{product.description}</p>

  
        <p><strong>Available Sizes:</strong> 30ml, 50ml, 100ml</p>

       
        <button className="btn btn-outline-primary mb-4" onClick={handleShare}>
          Share This Product
        </button>

        
        <section>
          <h5>Reviews</h5>
          {reviews.length === 0 && <p>No reviews yet. Be the first to review!</p>}

          <ul className="list-group mb-3">
            {reviews.map((review) => (
              <li key={review._id || review.date} className="list-group-item">
                {review.content}
                <br />
                <small className="text-muted">{new Date(review.date).toLocaleDateString()}</small>
              </li>
            ))}
          </ul>

          <form onSubmit={handleReviewSubmit}>
            <div className="mb-3">
              <textarea
                className="form-control"
                rows="3"
                placeholder="Write your review..."
                value={newReview}
                onChange={e => setNewReview(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-primary">Add Review</button>
          </form>
        </section>
      </div>
    </div>
  );
};

export default ProductDetail;

import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import './Details.css'

const Details = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const product = location.state?.product

  if (!product) {
    return (
      <div className="details-container">
        <h2>Product not found</h2>
        <button onClick={() => navigate('/product')}>Back to Products</button>
      </div>
    )
  }

  return (
    <div className="details-container">
      <button className="back-btn" onClick={() => navigate('/product')}>← Back</button>
      
      <div className="details-content">
        <div className="details-image">
          <img src={product.image} alt={product.title} />
        </div>
        
        <div className="details-info">
          <h1>{product.title}</h1>
          
          <div className="details-price">
            <h2>${product.price}</h2>
          </div>
          
          <div className="details-rating">
            <p><strong>Rating:</strong> {product.rating?.rate} ⭐ ({product.rating?.count} reviews)</p>
          </div>
          
          <div className="details-description">
            <h3>Description</h3>
            <p>{product.description}</p>
          </div>
          
          <div className="details-category">
            <p><strong>Category:</strong> {product.category}</p>
          </div>
          
          <button className="add-to-cart-btn">Add to Cart</button>
        </div>
      </div>
    </div>
  )
}

export default Details

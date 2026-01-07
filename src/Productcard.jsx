import React, { useEffect } from 'react'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom'
import './ProductCard.css'

const Productcard = () => {
    const navigate = useNavigate()
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("all");
    const [categories, setCategories] = useState([]);
    const [sortBy, setSortBy] = useState("none");
    const [cart , setCart] = useState([]);
    // const [detail , setDetail] = useState(null);

    useEffect(() => {
        const Api_Products = async () => {
            try {
                const res = await fetch("https://fakestoreapi.com/products");
                const data = await res.json();
                setProducts(data);
                const unique = Array.from(new Set(data.map(p => p.category)));
                setCategories(["all", ...unique]);
            } catch (err) {
                console.log("API failed");
            }
        };
         Api_Products();
    }, []);
    const filteredProducts = products.filter(product => {
  const matchesSearch = product.title.toLowerCase().includes(search.toLowerCase()) || product.category.toLowerCase().includes(search.toLowerCase());
  const matchesCategory = category === 'all' || category === '' ? true : product.category === category;
  return matchesSearch && matchesCategory;
});

    const sortedProducts = [...filteredProducts].sort((a, b) => {
      switch(sortBy) {
        case 'price-low-high':
          return a.price - b.price;
        case 'price-high-low':
          return b.price - a.price;
        case 'alpha-a-z':   
          return a.title.localeCompare(b.title);
        case 'alpha-z-a':
          return b.title.localeCompare(a.title);
        default:
          return 0;
      }
    });
const addToCart = (product) => {
  setCart([...cart, product]);
}
console.log(cart);
    
    

 return (
    <>
    <div className="navbar">
    <p>PRODUCTS</p>

      <input
        className="search-input"
        placeholder="Search for milk, bread, fruits..."
         onChange={e => setSearch(e.target.value)}
      />
      <select className="dropdown" value={category} onChange={e => setCategory(e.target.value)}>
        {categories.length === 0 ? (
          <option value="all">all</option>
        ) : (
          categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))
        )}
      </select>


      <select className="dropdown" value={sortBy} onChange={e => setSortBy(e.target.value)}>
        <option value="none">Sort</option>
        <option value="alpha-a-z">Alphabetical (A-Z)</option>
        <option value="alpha-z-a">Alphabetical (Z-A)</option>
        <option value="price-low-high">Price: Low to High</option>
        <option value="price-high-low">Price: High to Low</option>
      </select>
    </div>
  <div className="product-card">
        {sortedProducts.map(product => (
          <div key={product.id} className="card" onClick={() => navigate(`/product/${product.id}`, { state: { product } })}>
            <img src={product.image} alt={product.title} />
            <h4>{product.title}</h4>
            <p>${product.price}</p>
            <p className="product-description">{product.description}</p>
            <button onClick={(e) => { e.stopPropagation(); addToCart(product); }}>Add to Cart</button>
          </div>
        ))}
      </div>
  </>
);
}


export default Productcard

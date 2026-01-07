import { useState } from 'react'
import reactLogo from './assets/react.svg'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './Home.jsx'
import Navbar from './Navbar.jsx'
import ProductCard from './Productcard.jsx'
import Cart from './Cart.jsx'
import Details from './Details.jsx'


 const App = () => {
  const [count, setCount] = useState(0)
  const [cart, setCart] = useState([])
  const [detail , setDetail] = useState(null);

  return (
    <BrowserRouter>
      <div className='app'>
        <Navbar/>
        <Routes> 
          <Route path='/' element={<Home/>}/>
          <Route path='/product' element={<ProductCard detail={detail} setDetail={setDetail} />}/>
          <Route path='/product/:id' element={<Details/>}/>
          <Route path='/cart' element={<Cart cart={cart} setCart={setCart} />}/>
          <Route path='*' element={<h1>404 Not Found</h1>}/>
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App

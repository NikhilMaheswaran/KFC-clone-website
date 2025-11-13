import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Deals from './pages/Deals'
import Menu from './pages/Menu'
import Cart from './pages/Cart' // <-- 1. IMPORT CART
import { BrowserRouter, Routes, Route } from 'react-router-dom';


function App() {
  const [cart, setCart] = useState([]);

  // Function to add an item to the cart
  const handleAddItem = (item) => {
    // Add a unique id to each item for cart management
    const newItem = { ...item, id: crypto.randomUUID() };
    setCart([...cart, newItem]);
    alert(`${item.name} was added to your order!`);
  };

  return (
    <>
     <BrowserRouter>
     <Navbar cartCount={cart.length} />

     <main className='main-content'>
       <Routes>
        <Route path='/' element={<Home/>}/>
        <Route 
          path='/deals' 
          element={<Deals onAddItem={handleAddItem} />}
        />
        <Route 
          path='/menu' 
          element={<Menu onAddItem={handleAddItem} />}
        />
        
        {/* --- 2. ADD THE CART ROUTE --- */}
        <Route 
          path='/cart'
          // Pass the cart state and the setCart function
          element={<Cart cart={cart} setCart={setCart} />}
        />
        
        </Routes>
      </main>
      <Footer/> 
    </BrowserRouter>
    </>
  )
}

export default App
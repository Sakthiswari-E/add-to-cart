import React, { useState } from 'react';
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
import CartModal from './components/CartModal';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {
  const [cart, setCart] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const addToCart = (product) => {
    if (cart.some(item => item.id === product.id)) {
      toast.warn("Item already added to the cart");
    } else {
      setCart([...cart, product]);
      toast.success("Item added to cart");
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
    toast.info("Item removed from cart");
  };

  return (
    <div>
      <Navbar cartCount={cart.length} openModal={() => setIsModalOpen(true)} />
      <ProductList addToCart={addToCart} />
      <CartModal
        isOpen={isModalOpen}
        cartItems={cart}
        removeFromCart={removeFromCart}
        closeModal={() => setIsModalOpen(false)}
      />
      <ToastContainer />
    </div>
  );
};

export default App;





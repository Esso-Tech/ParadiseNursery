import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import AboutUs from './AboutUs';
import ProductList from './ProductList';
import CartItem from './CartItem';
import { clearCart } from './CartSlice';
import './App.css';

function App() {
  const [view, setView] = useState('landing'); // 'landing' | 'products' | 'cart'
  const [checkedOut, setCheckedOut] = useState(false);
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const totalItemCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  const goTo = (nextView) => {
    setCheckedOut(false);
    setView(nextView);
  };

  const handleCheckout = () => {
    dispatch(clearCart());
    setCheckedOut(true);
  };

  return (
    <div className="app">
      <header className="navbar">
        <button className="navbar__brand" onClick={() => goTo('landing')}>
          <span className="navbar__leaf" aria-hidden="true">🌿</span>
          Paradise Nursery
        </button>

        <nav className="navbar__links">
          <button
            className={`navbar__link ${view === 'landing' ? 'is-active' : ''}`}
            onClick={() => goTo('landing')}
          >
            Home
          </button>
          <button
            className={`navbar__link ${view === 'products' ? 'is-active' : ''}`}
            onClick={() => goTo('products')}
          >
            Plants
          </button>
          <button
            className={`navbar__link navbar__link--cart ${view === 'cart' ? 'is-active' : ''}`}
            onClick={() => goTo('cart')}
          >
            Cart
            <span className="navbar__cart-badge">{totalItemCount}</span>
          </button>
        </nav>
      </header>

      <main>
        {view === 'landing' && (
          <>
            <section className="hero">
              <div className="hero__leaves" aria-hidden="true">
                <span className="hero__leaf hero__leaf--1">🌿</span>
                <span className="hero__leaf hero__leaf--2">🍃</span>
                <span className="hero__leaf hero__leaf--3">🌱</span>
              </div>
              <div className="hero__content">
                <span className="eyebrow">Paradise Nursery</span>
                <h1 className="hero__heading">
                  Bring the jungle
                  <br />
                  indoors.
                </h1>
                <p className="hero__subheading">
                  Hand-raised houseplants, potted in living soil and shipped
                  straight to your doorstep — from low-light survivors to
                  fragrant showpieces.
                </p>
                <button className="btn btn--primary btn--large" onClick={() => goTo('products')}>
                  Get Started
                </button>
              </div>
            </section>
            <AboutUs />
          </>
        )}

        {view === 'products' && <ProductList />}

        {view === 'cart' && !checkedOut && (
          <CartItem onContinueShopping={() => goTo('products')} onCheckout={handleCheckout} />
        )}

        {view === 'cart' && checkedOut && (
          <div className="cart cart--empty">
            <span className="cart__empty-icon" aria-hidden="true">🌸</span>
            <h1 className="cart__empty-heading">Order placed!</h1>
            <p className="cart__empty-text">
              Your plants are being packed with care. A confirmation is on
              its way.
            </p>
            <button className="btn btn--primary" onClick={() => goTo('products')}>
              Keep Browsing
            </button>
          </div>
        )}
      </main>

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Paradise Nursery. Grown with care.</p>
      </footer>
    </div>
  );
}

export default App;

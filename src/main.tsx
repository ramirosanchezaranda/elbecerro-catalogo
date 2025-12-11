import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App';
import ProductsPage from './ProductsPage';
import CartPage from './CartPage';
import { PageTransition, SmoothScroll } from './components';
import './design-system/fonts.css';
import './design-system/theme.css';

function AppWrapper() {
  return (
    <SmoothScroll>
      <PageTransition>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/productos" element={<ProductsPage />} />
          <Route path="/carrito" element={<CartPage />} />
        </Routes>
      </PageTransition>
    </SmoothScroll>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <AppWrapper />
    </BrowserRouter>
  </React.StrictMode>,
);

import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductPage from './pages/ProductPage';
import About from './pages/About';
import Wish from './pages/Wish';
import Success from './pages/Success';
import Cancel from './pages/Cancel';
import Legal from './pages/Legal';
import NotFound from './pages/NotFound';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/produkt/:slug" element={<ProductPage />} />
          <Route path="/ueber-mich" element={<About />} />
          <Route path="/wunschstueck" element={<Wish />} />
          <Route path="/danke" element={<Success />} />
          <Route path="/abgebrochen" element={<Cancel />} />
          <Route path="/impressum" element={<Legal kind="impressum" />} />
          <Route path="/datenschutz" element={<Legal kind="datenschutz" />} />
          <Route path="/agb" element={<Legal kind="agb" />} />
          <Route path="/widerruf" element={<Legal kind="widerruf" />} />
          <Route path="/versand" element={<Legal kind="versand" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}

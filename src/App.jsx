import { Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import WardrobePage from './pages/WardrobePage';
import ItemDetailPage from './pages/ItemDetailPage';
import SwapPage from './pages/SwapPage';
import MaterialGuidePage from './pages/MaterialGuidePage';
import './styles/index.css';

function App() {
  return (
    <div className="app-container">
      <NavBar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/wardrobe" element={<WardrobePage />} />
          <Route path="/wardrobe/:itemId" element={<ItemDetailPage />} />
          <Route path="/swap" element={<SwapPage />} />
          <Route path="/guide" element={<MaterialGuidePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

function NotFound() {
  return (
    <div className="not-found">
      <h2>Page Not Found</h2>
      <p>The page you are looking for does not exist.</p>
    </div>
  );
}

export default App;

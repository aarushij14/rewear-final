import { useState, useEffect } from 'react';
import { ref, push, onValue } from 'firebase/database';
import { database } from '../firebase';
import SwapCard from '../components/SwapCard';

function SwapPage() {
  const [swaps, setSwaps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [itemName, setItemName] = useState('');
  const [itemSize, setItemSize] = useState('');
  const [itemCategory, setItemCategory] = useState('Tops');
  const [itemCondition, setItemCondition] = useState('Good');
  const [itemDescription, setItemDescription] = useState('');
  const [formError, setFormError] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const swapsRef = ref(database, 'swaps');
    const unsubscribe = onValue(swapsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const swapsArray = Object.entries(data).map(([id, value]) => {
          return { id, ...value };
        });
        setSwaps(swapsArray);
      } else {
        setSwaps([]);
      }
      setLoading(false);
    }, (err) => {
      setError('Failed to load swap listings. Please try again.');
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!itemName.trim() || !itemSize.trim()) {
      setFormError('Please fill in all required fields.');
      return;
    }
    const newSwap = {
      itemName,
      itemSize,
      itemCategory,
      itemCondition,
      itemDescription,
      datePosted: new Date().toLocaleDateString(),
    };
    const swapsRef = ref(database, 'swaps');
    push(swapsRef, newSwap).then(() => {
      setItemName('');
      setItemSize('');
      setItemCategory('Tops');
      setItemCondition('Good');
      setItemDescription('');
      setFormError(null);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    }).catch((err) => {
      setFormError('Failed to post swap. Please try again.');
    });
  };

  const swapCards = swaps.map((swap) => {
    return <SwapCard key={swap.id} swap={swap} />;
  });

  return (
    <div className="swap-page">
      <h1>Swap Board</h1>
      <p className="swap-intro">Post clothes you no longer need and browse what others are giving away. Give your clothes a second life!</p>

      <section className="post-swap-section">
        <h2>Post a Swap Listing</h2>
        {formError && <p className="error-message">{formError}</p>}
        {submitted && <p className="success-message">Your listing was posted successfully!</p>}
        <form className="swap-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="swap-name">Item Name:</label>
            <input
              type="text"
              id="swap-name"
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              placeholder="e.g. Floral Summer Dress"
            />
          </div>
          <div className="form-group">
            <label htmlFor="swap-size">Size:</label>
            <input
              type="text"
              id="swap-size"
              value={itemSize}
              onChange={(e) => setItemSize(e.target.value)}
              placeholder="e.g. M, L, 32x30"
            />
          </div>
          <div className="form-group">
            <label htmlFor="swap-category">Category:</label>
            <select
              id="swap-category"
              value={itemCategory}
              onChange={(e) => setItemCategory(e.target.value)}>
              <option value="Tops">Tops</option>
              <option value="Bottoms">Bottoms</option>
              <option value="Dresses">Dresses</option>
              <option value="Outerwear">Outerwear</option>
              <option value="Shoes">Shoes</option>
              <option value="Accessories">Accessories</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="swap-condition">Condition:</label>
            <select
              id="swap-condition"
              value={itemCondition}
              onChange={(e) => setItemCondition(e.target.value)}>
              <option value="Like New">Like New</option>
              <option value="Good">Good</option>
              <option value="Fair">Fair</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="swap-description">Description:</label>
            <input
              type="text"
              id="swap-description"
              value={itemDescription}
              onChange={(e) => setItemDescription(e.target.value)}
              placeholder="e.g. Worn twice, no stains, great quality"
            />
          </div>
          <button type="submit" className="btn-primary">Post Listing</button>
        </form>
      </section>

      <section className="swap-listings">
        <h2>Available Swaps</h2>
        {loading && <p className="loading-message">Loading swap listings...</p>}
        {error && <p className="error-message">{error}</p>}
        {!loading && swaps.length === 0 && (
          <p className="empty-message">No swap listings yet. Be the first to post one!</p>
        )}
        <div className="swap-grid">
          {swapCards}
        </div>
      </section>
    </div>
  );
}

export default SwapPage;

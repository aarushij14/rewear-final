import { useState, useEffect } from 'react';
import { ref, push, onValue, update } from 'firebase/database';
import { database } from '../firebase';
import WardrobeItem from '../components/WardrobeItem';
import AddItemForm from '../components/AddItemForm';

function WardrobePage() {
  const [items, setItems] = useState([]);
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const itemsRef = ref(database, 'wardrobe');
    const unsubscribe = onValue(itemsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const itemsArray = Object.entries(data).map(([id, value]) => {
          return { id, ...value };
        });
        setItems(itemsArray);
      } else {
        setItems([]);
      }
      setLoading(false);
    }, (err) => {
      setError('Failed to load wardrobe items. Please try again.');
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const addItem = (newItem) => {
    const itemsRef = ref(database, 'wardrobe');
    push(itemsRef, newItem).catch((err) => {
      setError('Failed to add item. Please try again.');
    });
  };

  const updateStatus = (itemId, newStatus) => {
    const itemRef = ref(database, 'wardrobe/' + itemId);
    update(itemRef, { status: newStatus }).catch((err) => {
      setError('Failed to update item. Please try again.');
    });
  };

  const categories = ['All', 'Tops', 'Bottoms', 'Dresses', 'Outerwear', 'Shoes', 'Accessories'];
  const statuses = ['All', 'Keeping', 'Donating', 'Repurposing', 'Swapping'];

  const filteredItems = items.filter((item) => {
    const categoryMatch = filterCategory === 'All' || item.category === filterCategory;
    const statusMatch = filterStatus === 'All' || item.status === filterStatus;
    return categoryMatch && statusMatch;
  });

  const impactScore = items.filter((item) => {
    return item.status === 'Donating' || item.status === 'Repurposing' || item.status === 'Swapping';
  }).length;

  const itemCards = filteredItems.map((item) => {
    return <WardrobeItem key={item.id} item={item} onStatusChange={updateStatus} />;
  });

  return (
    <div className="wardrobe-page">
      <h1>My Wardrobe</h1>

      <div className="impact-banner">
        <p>♻️ Your Impact Score: <strong>{impactScore}</strong> items kept out of landfill!</p>
      </div>

      {error && <p className="error-message">{error}</p>}

      <AddItemForm onAddItem={addItem} />

      <section className="filter-section">
        <h2>Filter Your Wardrobe</h2>
        <form className="filter-form">
          <div className="form-group">
            <label htmlFor="category-filter">Category:</label>
            <select
              id="category-filter"
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}>
              {categories.map((cat) => {
                return <option key={cat} value={cat}>{cat}</option>;
              })}
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="status-filter">Status:</label>
            <select
              id="status-filter"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}>
              {statuses.map((status) => {
                return <option key={status} value={status}>{status}</option>;
              })}
            </select>
          </div>
        </form>
      </section>

      {loading && <p className="loading-message">Loading your wardrobe...</p>}

      <section className="wardrobe-grid">
        {!loading && filteredItems.length === 0 && (
          <p className="empty-message">No items found. Add some clothes above!</p>
        )}
        {itemCards}
      </section>
    </div>
  );
}

export default WardrobePage;

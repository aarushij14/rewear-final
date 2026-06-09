import { useState, useEffect } from 'react';
import { ref, onValue, update } from 'firebase/database';
import { database } from '../firebase';
import { useParams, Link } from 'react-router-dom';

function ItemDetailPage() {
  const { itemId } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [status, setStatus] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const itemRef = ref(database, 'wardrobe/' + itemId);
    const unsubscribe = onValue(itemRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        setItem({ id: itemId, ...data });
        setStatus(data.status);
      } else {
        setError('Item not found.');
      }
      setLoading(false);
    }, (err) => {
      setError('Failed to load item. Please try again.');
      setLoading(false);
    });
    return () => unsubscribe();
  }, [itemId]);

  const handleStatusUpdate = (e) => {
    e.preventDefault();
    const itemRef = ref(database, 'wardrobe/' + itemId);
    update(itemRef, { status }).then(() => {
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }).catch((err) => {
      setError('Failed to update status. Please try again.');
    });
  };

  if (loading) {
    return <p className="loading-message">Loading item details...</p>;
  }

  if (error) {
    return (
      <div className="error-page">
        <p className="error-message">{error}</p>
        <Link to="/wardrobe" className="btn-primary">Back to Wardrobe</Link>
      </div>
    );
  }

  return (
    <div className="item-detail-page">
      <Link to="/wardrobe" className="back-link">← Back to Wardrobe</Link>
      <div className="item-detail-card">
        <h1>{item.name}</h1>
        <div className="item-detail-info">
          <p><strong>Category:</strong> {item.category}</p>
          <p><strong>Description:</strong> {item.description}</p>
          <p><strong>Date Added:</strong> {item.dateAdded}</p>
          <p><strong>Current Status:</strong> {item.status}</p>
        </div>
        <section className="update-status-section">
          <h2>Update Status</h2>
          {saved && <p className="success-message">Status updated successfully!</p>}
          <form className="update-status-form" onSubmit={handleStatusUpdate}>
            <div className="form-group">
              <label htmlFor="detail-status">New Status:</label>
              <select
                id="detail-status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}>
                <option value="Keeping">Keeping</option>
                <option value="Donating">Donating</option>
                <option value="Repurposing">Repurposing</option>
                <option value="Swapping">Swapping</option>
              </select>
            </div>
            <button type="submit" className="btn-primary">Save Status</button>
          </form>
        </section>
      </div>
    </div>
  );
}

export default ItemDetailPage;

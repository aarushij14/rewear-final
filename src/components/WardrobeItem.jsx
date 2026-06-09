import { Link } from 'react-router-dom';

function WardrobeItem({ item, onStatusChange }) {
  const handleStatusChange = (e) => {
    onStatusChange(item.id, e.target.value);
  };

  return (
    <div className="wardrobe-item-card">
      <div className="item-header">
        <h3>{item.name}</h3>
        <span className="item-category">{item.category}</span>
      </div>
      <p className="item-description">{item.description}</p>
      <p className="item-date">Added: {item.dateAdded}</p>
      <div className="item-status">
        <label htmlFor={'status-' + item.id}>Status:</label>
        <select
          id={'status-' + item.id}
          value={item.status}
          onChange={handleStatusChange}>
          <option value="Keeping">Keeping</option>
          <option value="Donating">Donating</option>
          <option value="Repurposing">Repurposing</option>
          <option value="Swapping">Swapping</option>
        </select>
      </div>
      <Link to={'/wardrobe/' + item.id} className="btn-secondary">View Details</Link>
    </div>
  );
}

export default WardrobeItem;

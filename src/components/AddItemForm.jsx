import { useState } from 'react';

function AddItemForm({ onAddItem }) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Tops');
  const [status, setStatus] = useState('Keeping');
  const [description, setDescription] = useState('');
  const [error, setError] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter a name for your item.');
      return;
    }
    const newItem = {
      name,
      category,
      status,
      description,
      dateAdded: new Date().toLocaleDateString(),
    };
    onAddItem(newItem);
    setName('');
    setCategory('Tops');
    setStatus('Keeping');
    setDescription('');
    setError(null);
  };

  return (
    <section className="add-item-section">
      <h2>Add a Clothing Item</h2>
      {error && <p className="error-message">{error}</p>}
      <form className="add-item-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="item-name">Item Name:</label>
          <input
            type="text"
            id="item-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Blue Denim Jacket"
          />
        </div>
        <div className="form-group">
          <label htmlFor="item-category">Category:</label>
          <select
            id="item-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}>
            <option value="Tops">Tops</option>
            <option value="Bottoms">Bottoms</option>
            <option value="Dresses">Dresses</option>
            <option value="Outerwear">Outerwear</option>
            <option value="Shoes">Shoes</option>
            <option value="Accessories">Accessories</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="item-status">Status:</label>
          <select
            id="item-status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}>
            <option value="Keeping">Keeping</option>
            <option value="Donating">Donating</option>
            <option value="Repurposing">Repurposing</option>
            <option value="Swapping">Swapping</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="item-description">Description:</label>
          <input
            type="text"
            id="item-description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="e.g. Size M, worn twice, great condition"
          />
        </div>
        <button type="submit" className="btn-primary">Add to Wardrobe</button>
      </form>
    </section>
  );
}

export default AddItemForm;

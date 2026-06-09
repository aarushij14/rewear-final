import { useState } from 'react';

const materialData = {
  'Cotton': {
    description: 'Natural fiber that is biodegradable and recyclable.',
    recommendations: [
      { action: 'Donate to Goodwill or Salvation Army', icon: '🤝' },
      { action: 'Compost worn-out cotton items (cut into strips)', icon: '🌱' },
      { action: 'Repurpose as cleaning rags or tote bags', icon: '♻️' },
      { action: 'Swap with others in the ReWear Swap Board', icon: '👗' },
    ],
    tip: 'Cotton is one of the easiest fabrics to recycle and donate!',
  },
  'Polyester': {
    description: 'Synthetic plastic-based fiber that takes 200+ years to decompose.',
    recommendations: [
      { action: 'Donate to Goodwill — they resell or recycle synthetics', icon: '🤝' },
      { action: 'Drop off at H&M or Zara in-store recycling bins', icon: '🏬' },
      { action: 'Use TerraCycle textile recycling program', icon: '♻️' },
      { action: 'Swap on ReWear to extend its life', icon: '👗' },
    ],
    tip: 'Never throw polyester in the trash — it releases microplastics in landfills!',
  },
  'Denim': {
    description: 'Heavy cotton fabric that is very durable and long-lasting.',
    recommendations: [
      { action: "Donate to Blue Jeans Go Green program", icon: '🤝' },
      { action: 'Repurpose into bags, patches, or home decor', icon: '✂️' },
      { action: 'Swap or sell — denim is always in demand', icon: '👗' },
      { action: 'Drop off at Levi\'s in-store recycling', icon: '🏬' },
    ],
    tip: 'Denim is extremely durable — always try to repurpose before recycling!',
  },
  'Wool': {
    description: 'Natural animal fiber that is biodegradable and very warm.',
    recommendations: [
      { action: 'Donate to shelters — wool is great for warmth', icon: '🤝' },
      { action: 'Compost small wool scraps', icon: '🌱' },
      { action: 'Repurpose as insulation or stuffing', icon: '♻️' },
      { action: 'Swap on ReWear — wool items are valuable', icon: '👗' },
    ],
    tip: 'Wool biodegrades in 1-5 years compared to 200+ years for synthetics!',
  },
  'Silk': {
    description: 'Natural protein fiber that is biodegradable and luxurious.',
    recommendations: [
      { action: 'Donate to consignment stores — silk has high resale value', icon: '🤝' },
      { action: 'Repurpose as scarves, headbands, or gift wrapping', icon: '✂️' },
      { action: 'Swap on ReWear — silk is highly sought after', icon: '👗' },
      { action: 'Compost worn-out silk scraps', icon: '🌱' },
    ],
    tip: 'Silk is a premium fabric — always try to donate or swap before discarding!',
  },
  'Nylon': {
    description: 'Synthetic fiber commonly used in activewear and hosiery.',
    recommendations: [
      { action: 'Drop off at H&M recycling bins', icon: '🏬' },
      { action: 'Use TerraCycle for hard-to-recycle nylon items', icon: '♻️' },
      { action: 'Donate activewear to sports programs or shelters', icon: '🤝' },
      { action: 'Swap on ReWear if in good condition', icon: '👗' },
    ],
    tip: 'Nylon takes 30-40 years to decompose — always recycle or donate!',
  },
};

function RecommendationCard({ rec }) {
  return (
    <div className="rec-card">
      <span className="rec-icon">{rec.icon}</span>
      <p>{rec.action}</p>
    </div>
  );
}

function MaterialGuidePage() {
  const [selectedMaterial, setSelectedMaterial] = useState('');
  const [searched, setSearched] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (selectedMaterial) {
      setSearched(true);
    }
  };

  const materials = Object.keys(materialData);

  const materialInfo = materialData[selectedMaterial];

  const recCards = searched && materialInfo
    ? materialInfo.recommendations.map((rec) => {
        return <RecommendationCard key={rec.action} rec={rec} />;
      })
    : [];

  return (
    <div className="material-guide-page">
      <h1>What To Do With Your Clothes</h1>
      <p className="guide-intro">Not sure what to do with an old piece of clothing? Select its material below and we'll tell you the most ethical and eco-friendly options.</p>

      <section className="material-search-section">
        <h2>Find Recommendations by Material</h2>
        <form className="material-form" onSubmit={handleSearch}>
          <div className="form-group">
            <label htmlFor="material-select">Fabric Material:</label>
            <select
              id="material-select"
              value={selectedMaterial}
              onChange={(e) => {
                setSelectedMaterial(e.target.value);
                setSearched(false);
              }}>
              <option value="">-- Select a material --</option>
              {materials.map((material) => {
                return <option key={material} value={material}>{material}</option>;
              })}
            </select>
          </div>
          <button type="submit" className="btn-primary">Get Recommendations</button>
        </form>
      </section>

      {searched && materialInfo && (
        <section className="material-results">
          <h2>{selectedMaterial}</h2>
          <p className="material-description">{materialInfo.description}</p>
          <div className="tip-banner">
            <p>💡 <strong>Tip:</strong> {materialInfo.tip}</p>
          </div>
          <h3>What You Can Do:</h3>
          <div className="rec-grid">
            {recCards}
          </div>
        </section>
      )}

      {searched && !materialInfo && (
        <p className="error-message">Material not found. Please select from the list.</p>
      )}

      <section className="materials-overview">
        <h2>Quick Material Guide</h2>
        <div className="materials-grid">
          <div className="material-card">
            <img src="/fashion.png" alt="Sustainable clothing items" />
            <h3>Natural Fibers</h3>
            <p>Cotton, wool, silk, and linen are biodegradable and easier to recycle. Always prioritize donating or composting these.</p>
          </div>
          <div className="material-card">
            <img src="/swap.png" alt="Clothes being swapped" />
            <h3>Synthetic Fibers</h3>
            <p>Polyester, nylon, and acrylic are plastic-based. They need special recycling programs — never throw them in the trash.</p>
          </div>
          <div className="material-card">
            <img src="/thrift.png" alt="Thrift store clothing" />
            <h3>When In Doubt</h3>
            <p>If you're unsure, donate to Goodwill or use the ReWear Swap Board. Keeping clothes in circulation is always better than landfill.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default MaterialGuidePage;
